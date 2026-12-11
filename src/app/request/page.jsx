import FooterArea from "@/components/FooterArea";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schemas";
import Header from "@/components/Header";
import ServiceRequestForm from "@/components/ServiceRequestForm";
import Preloader from "@/helper/Preloader";
import AosInit from "@/helper/AosInit";

export const metadata = {
  title: "Request a Quote | RapidFix - 112 Sinnott Rd, Scarborough",
  description:
    "Request a quote from RapidFix in Scarborough. Auto repair, diesel repair, diagnostics, maintenance and fleet services. We confirm every request by phone or email.",
  alternates: { canonical: "/request/" },
  openGraph: { title: "Request a Quote | RapidFix - 112 Sinnott Rd, Scarborough", description: "Request a quote for auto repair, diesel repair, diagnostics, maintenance and fleet services.", url: "/request/" },
  twitter: { card: "summary_large_image", title: "Request a Quote | RapidFix - 112 Sinnott Rd, Scarborough", description: "Request a quote for auto repair, diesel repair, diagnostics, maintenance and fleet services." },
};

/* Landing-page design notes (conversion research applied):
 * - Single goal: the form. No hero banner, no competing CTAs, no nav leaks
 *   inside the content column.
 * - Trust sits proximal to the ask: proof points wrap the form, not the footer.
 * - Risk reversal up front: free quote, no obligation, quote before any work.
 * - Expectation setting ("what happens next") lowers form anxiety — CXL/Unbounce
 *   canon: uncertainty is the biggest silent conversion killer on lead forms.
 * - Specificity beats adjectives: real address, real hours, real phone number.
 * - Mobile-first ordering: reassurance strip → headline → form → proof depth,
 *   because most paid traffic arrives on phones.
 * Nothing here invents proof — every claim already exists on this site. */
const page = () => {
  return (
    <>
      <Preloader />
      <Header />
      <JsonLd data={breadcrumbSchema([{ name: "Request a Quote", url: "/request/" }])} />

      <style>{`
        .rf-lp { background: linear-gradient(180deg, #f6f8fb 0%, #ffffff 55%); padding: 30px 0 60px; }
        .rf-hero { display: grid; grid-template-columns: 1fr; gap: 26px; align-items: center; max-width: 1120px; margin: 0 auto; }
        @media (min-width: 992px) { .rf-hero { grid-template-columns: 6fr 5fr; gap: 44px; } }
        .rf-kicker { display: inline-block; font-size: 12.5px; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; color: #d6130e; background: #fdeceb; border: 1px solid #f6cfcc; border-radius: 999px; padding: 5px 13px; margin-bottom: 14px; }
        .rf-hero h1 { font-size: clamp(28px, 4.4vw, 44px); font-weight: 800; color: #101c2c; line-height: 1.14; margin: 0 0 14px; }
        .rf-sub { font-size: 16.5px; color: #4a5a6d; line-height: 1.55; margin: 0 0 18px; max-width: 52ch; }
        .rf-chips { list-style: none; margin: 0 0 22px; padding: 0; display: grid; gap: 9px; }
        .rf-chips li { display: flex; align-items: center; gap: 9px; font-size: 14.5px; font-weight: 600; color: #1e3a5f; }
        .rf-chips svg { color: #1f9d55; flex-shrink: 0; }
        .rf-ctas { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
        .rf-cta-main { display: inline-flex; align-items: center; gap: 8px; background: #d6130e; color: #fff; font-weight: 700; font-size: 15.5px; padding: 13px 24px; border-radius: 10px; text-decoration: none; box-shadow: 0 6px 18px rgba(214, 19, 14, 0.28); transition: transform .15s ease, box-shadow .15s ease; }
        .rf-cta-main:hover { transform: translateY(-1px); box-shadow: 0 9px 24px rgba(214, 19, 14, 0.34); color: #fff; }
        .rf-cta-call { display: inline-flex; align-items: center; gap: 8px; background: #fff; color: #101c2c; font-weight: 700; font-size: 15.5px; padding: 12px 20px; border-radius: 10px; text-decoration: none; border: 1.5px solid #d4dce6; transition: border-color .15s ease; }
        .rf-cta-call:hover { border-color: #101c2c; color: #101c2c; }
        .rf-hours { margin-top: 12px; font-size: 13px; color: #6b7a8d; }
        .rf-formcard { background: #fff; border: 1px solid #e4e9f0; border-radius: 14px; padding: 24px 22px 28px; box-shadow: 0 14px 40px rgba(16, 28, 44, 0.1); position: relative; }
        .rf-formcard::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 4px; border-radius: 14px 14px 0 0; background: linear-gradient(90deg, #d6130e, #ff5a3c); }
        .rf-formhead { text-align: center; margin-bottom: 14px; }
        .rf-formhead strong { display: block; font-size: 17px; color: #101c2c; }
        .rf-formhead small { color: #5b6b7e; font-size: 13px; }
        .rf-proof { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 13px; max-width: 1120px; margin: 42px auto 0; }
        .rf-proofitem { background: #fff; border: 1px solid #e7ecf2; border-radius: 11px; padding: 15px 16px; display: flex; gap: 12px; align-items: flex-start; }
        .rf-proofitem .rf-ico { width: 34px; height: 34px; border-radius: 8px; background: #eaf4ec; color: #1f9d55; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .rf-proofitem strong { display: block; font-size: 14px; color: #14253a; margin-bottom: 2px; }
        .rf-proofitem span { font-size: 12.5px; color: #5b6b7e; line-height: 1.45; }
        .rf-shopline { max-width: 1120px; margin: 22px auto 0; background: #101c2c; color: #dfe7f0; border-radius: 12px; padding: 15px 20px; font-size: 13.5px; display: flex; flex-wrap: wrap; gap: 6px 26px; align-items: center; justify-content: center; }
        .rf-shopline a { color: #ffb4ad; font-weight: 700; text-decoration: none; }
      `}</style>

      <div className="rf-lp">
        <div className="container">

          <div className="rf-hero">
            {/* Copy column — headline, chips, dual CTA */}
            <div data-aos="fade-up">
              <span className="rf-kicker">Scarborough Auto &amp; Diesel Repair</span>
              <h1>Fast, honest auto &amp; diesel repair in Scarborough</h1>
              <p className="rf-sub">
                Cars, work trucks and commercial fleets. Certified technicians and a clear
                quote before any work starts — you approve the price first, always.
              </p>
              <ul className="rf-chips">
                <li><CheckIcon /> Same-day service on urgent repairs</li>
                <li><CheckIcon /> Cars, diesel and fleet — one shop</li>
                <li><CheckIcon /> Quote approved before work begins</li>
              </ul>
              <div className="rf-ctas">
                <a href="#rf-quote" className="rf-cta-main">Get My Free Quote</a>
                <a href="tel:+14378364848" className="rf-cta-call">
                  <PhoneIcon /> Call (437) 836-4848
                </a>
              </div>
              <div className="rf-hours">Open Mon to Fri, 8:00 AM – 6:00 PM · 112 Sinnott Rd, Scarborough</div>
            </div>

            {/* Form column — embedded directly in the hero, above the fold.
                The form component itself is untouched. */}
            <div id="rf-quote" data-aos="fade-up" data-aos-delay="90">
              <div className="rf-formcard">
                <div className="rf-formhead">
                  <strong>Get a free quote</strong>
                  <small>Takes under a minute. We reply fast, usually same day.</small>
                </div>
                <ServiceRequestForm />
              </div>
            </div>
          </div>

          {/* Proof row — depth below the hero for visitors who scroll */}
          <div className="rf-proof" data-aos="fade-up" data-aos-delay="140">
            <div className="rf-proofitem">
              <span className="rf-ico"><ShieldIcon /></span>
              <div><strong>Certified technicians</strong><span>Auto, diesel and heavy-duty — trained, certified, quality parts.</span></div>
            </div>
            <div className="rf-proofitem">
              <span className="rf-ico"><WrenchIcon /></span>
              <div><strong>Honest, upfront pricing</strong><span>You approve the quote before any work begins. No surprises, ever.</span></div>
            </div>
            <div className="rf-proofitem">
              <span className="rf-ico"><ClockIcon /></span>
              <div><strong>Fast turnaround</strong><span>Same-day service available for most repairs, when bays allow.</span></div>
            </div>
          </div>

          <div className="rf-shopline">
            <span><strong style={{ color: "#fff" }}>RapidFix Auto &amp; Diesel Service</strong></span>
            <span>112 Sinnott Rd, Scarborough, ON M1L 4S6</span>
            <span>Mon – Fri: 8:00 AM – 6:00 PM</span>
            <a href="tel:+14378364848">Call (437) 836-4848</a>
          </div>

        </div>
      </div>

      <FooterArea />
      <AosInit />
    </>
  );
};

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ width: 15, height: 15 }}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
function ShieldIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function WrenchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default page;
