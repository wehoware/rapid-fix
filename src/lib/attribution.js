"use client";

// Captures Google Ads click IDs + UTM params on first landing and persists
// them so a lead submitted on a later page still carries its ad attribution.
// Click IDs persist for 90 days (Google Ads offline conversion window).

const STORAGE_KEY = "rf_attrib_v1";
const ATTRIB_TTL_MS = 90 * 24 * 60 * 60 * 1000; // 90 days

const CLICK_ID_KEYS = ["gclid", "gbraid", "wbraid"];
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
const TRACKED_KEYS = [...CLICK_ID_KEYS, ...UTM_KEYS];

function readStored() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    if (Date.now() - (parsed.capturedAt || 0) > ATTRIB_TTL_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

// Call once on app mount. If the URL carries click IDs/UTMs they are stored
// as first-touch attribution; otherwise existing stored values are kept.
export function captureAttribution() {
  if (typeof window === "undefined") return;

  try {
    const params = new URLSearchParams(window.location.search);
    const incoming = {};
    TRACKED_KEYS.forEach((key) => {
      const value = params.get(key);
      if (value) incoming[key] = value;
    });

    const hasNewData = Object.keys(incoming).length > 0;
    const stored = readStored();
    if (!hasNewData && stored) return;

    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...(stored || {}),
        ...incoming,
        landingPage: incoming.gclid ? window.location.pathname : stored?.landingPage || window.location.pathname,
        capturedAt: Date.now(),
      })
    );
  } catch {
    // Storage unavailable (private mode etc.) — attribution just won't persist.
  }
}

// Returns the persisted attribution object (or {} if none).
export function getAttribution() {
  if (typeof window === "undefined") return {};
  return readStored() || {};
}

// Fires a GTM dataLayer event after a successful lead submission.
// `user_data` follows Google's user-provided data schema so a GTM
// "User-Provided Data" variable can feed Enhanced Conversions for Leads.
export function pushLeadEvent({ email, phone }) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "generate_lead",
    user_data: {
      email: email || undefined,
      phone_number: phone || undefined,
    },
    attribution: getAttribution(),
  });
}

const SESSION_KEY = "rf_session_v1";

// Persistent per-browser session token so multiple tel: taps (and the
// calls they cause) can be grouped on the SaaS side.
export function getSessionToken() {
  if (typeof window === "undefined") return null;
  try {
    let token = window.localStorage.getItem(SESSION_KEY);
    if (!token) {
      token = Array.from(window.crypto.getRandomValues(new Uint8Array(16)))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      window.localStorage.setItem(SESSION_KEY, token);
    }
    return token;
  } catch {
    return null;
  }
}

const CALL_CLICK_API_BASE =
  process.env.NEXT_PUBLIC_WEHOWARE_API_BASE || "https://www.app.wehoware.ca";
const CALL_CLICK_CLIENT_ID =
  process.env.NEXT_PUBLIC_WEHOWARE_CLIENT_ID || "fce75c6e-733c-4f25-a0dd-bf067cdb6bcb";

function reportCallClick(anchor) {
  const payload = JSON.stringify({
    client_id: CALL_CLICK_CLIENT_ID,
    clicked_at: new Date().toISOString(),
    href: anchor.getAttribute("href") || null,
    landing_page: window.location.pathname,
    referrer: document.referrer || null,
    session_token: getSessionToken(),
    attribution: getAttribution(),
  });
  const url = `${CALL_CLICK_API_BASE}/api/public/call-clicks`;
  try {
    if (navigator.sendBeacon && navigator.sendBeacon(url, payload)) return;
  } catch {
    // fall through to fetch
  }
  try {
    fetch(url, { method: "POST", body: payload, keepalive: true }).catch(() => {});
  } catch {
    // Tracking is best-effort — never block the call.
  }
}


// Reports one pageview per SPA route change to the SaaS — the
// top-of-funnel traffic signal. Same session token as tel: clicks, so
// visitors join to clicks/leads deterministically server-side.
function reportPageview() {
  const attrib = getAttribution();
  const payload = JSON.stringify({
    client_id: CALL_CLICK_CLIENT_ID,
    viewed_at: new Date().toISOString(),
    path: window.location.pathname + window.location.search,
    referrer: document.referrer || null,
    session_token: getSessionToken(),
    gclid: attrib.gclid || null,
    gbraid: attrib.gbraid || null,
    wbraid: attrib.wbraid || null,
    utm_source: attrib.utm_source || null,
    utm_medium: attrib.utm_medium || null,
    utm_campaign: attrib.utm_campaign || null,
    utm_term: attrib.utm_term || null,
    utm_content: attrib.utm_content || null,
  });
  const url = `${CALL_CLICK_API_BASE}/api/public/pageviews`;
  try {
    fetch(url, { method: "POST", body: payload, keepalive: true }).catch(() => {});
  } catch {
    // best-effort analytics
  }
}

let lastPvPath = null;
// Fires a pageview now and hooks SPA navigation (pushState/popstate).
// Server dedupes same path+session inside 30s.
export function initPageviewTracking() {
  if (typeof window === "undefined") return;
  const fire = () => {
    const path = window.location.pathname + window.location.search;
    if (path === lastPvPath) return;
    lastPvPath = path;
    reportPageview();
  };
  fire();
  try {
    const orig = window.history.pushState;
    window.history.pushState = function (...args) {
      orig.apply(this, args);
      fire();
    };
    window.addEventListener("popstate", fire);
  } catch {
    // navigation hooks are best-effort — the initial ping already fired
  }
}

// Delegated listener: any tap on a link to the booking form (/request)
// reports a booking-intent click into the same ingest pipeline. The href
// distinguishes it from tel: clicks on the SaaS side — no schema change.
// Mounted once from <AttributionTracker />.
export function initRequestClickTracking() {
  if (typeof document === "undefined") return;
  document.addEventListener("click", (event) => {
    const anchor = event.target?.closest?.('a[href*="/request"]');
    if (!anchor) return;
    // Skip the bare nav of someone already on /request — clicking inside
    // the form page itself isn't a fresh booking-intent signal.
    if (window.location.pathname.startsWith("/request")) return;
    reportCallClick(anchor);
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "booking_click", attribution: getAttribution() });
    } catch {
      // ignore
    }
  });
}

// Delegated listener: any tap on a tel: link reports a call-intent click
// (SaaS ingest + Meta pixel Contact + GTM dataLayer event). Mounted once
// from <AttributionTracker /> in the root layout.
export function initCallClickTracking() {
  if (typeof document === "undefined") return;
  document.addEventListener("click", (event) => {
    const anchor = event.target?.closest?.('a[href^="tel:"]');
    if (!anchor) return;

    try {
      window.fbq?.("track", "Contact");
    } catch {
      // ignore
    }
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "call_click",
        attribution: getAttribution(),
        landing_page: window.location.pathname,
      });
    } catch {
      // ignore
    }
    reportCallClick(anchor);
  });
}
