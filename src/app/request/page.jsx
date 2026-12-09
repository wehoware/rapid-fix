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
 * - Risk reversal up front: free quote, no obligation, warranty-backed work.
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
        .rf-lp { background: linear-gradient(180deg, #f6f8fb 0%, #ffffff 42%); padding: 34px 0 64px; }
        .rf-strip { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px 22px; margin-bottom: 22px; }
        .rf-strip span { display: inline-flex; align-items: center; gap: 7px; font-size: 13.5px; font-weight: 600; color: #1e3a5f; }
        .rf-strip svg { color: #1f9d55; flex-shrink: 0; }
        .rf-headline { text-align: center; max-width: 640px; margin: 0 auto 30px; }
        .rf-headline h1 { font-size: clamp(26px, 4vw, 38px); font-weight: 800; color: #101c2c; line-height: 1.18; margin-bottom: 12px; }
        .rf-headline p { font-size: 16px; color: #4a5a6d; line-height: 1.55; margin: 0; }
        .rf-headline a { color: #d6130e; font-weight: 700; text-decoration: none; }
        .rf-grid { display: grid; grid-template-columns: 1fr; gap: 28px; align-items: start; max-width: 1080px; margin: 0 auto; }
        @media (min-width: 992px) {
          .rf-grid { grid-template-columns: 5fr 6fr; gap: 40px; }
          .rf-trustcol { position: sticky; top: 90px; }
          .rf-mobile-first { order: 2; }
          .rf-trustcol { order: 1; }
        }
        .rf-formcard { background: #fff; border: 1px solid #e4e9f0; border-radius: 14px; padding: 26px 22px 30px; box-shadow: 0 10px 34px rgba(16, 28, 44, 0.08); position: relative; }
        .rf-formcard::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 4px; border-radius: 14px 14px 0 0; background: linear-gradient(90deg, #d6130e, #ff5a3c); }
        .rf-formhead { text-align: center; margin-bottom: 16px; }
        .rf-formhead strong { display: block; font-size: 17px; color: #101c2c; }
        .rf-formhead small { color: #5b6b7e; font-size: 13px; }
        .rf-trustcol h2 { font-size: 19px; font-weight: 700; color: #101c2c; margin: 26px 0 14px; }
        .rf-trustcol h2:first-child { margin-top: 0; }
        .rf-points { display: grid; gap: 13px; margin: 0; padding: 0; list-style: none; }
        .rf-points li { display: flex; gap: 12px; align-items: flex-start; background: #fff; border: 1px solid #e7ecf2; border-radius: 10px; padding: 13px 15px; }
        .rf-points .rf-ico { width: 34px; height: 34px; border-radius: 8px; background: #eaf4ec; color: #1f9d55; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .rf-points strong { display: block; font-size: 14.5px; color: #14253a; margin-bottom: 2px; }
        .rf-points span { font-size: 13px; color: #5b6b7e; line-height: 1.45; }
        .rf-steps { counter-reset: step; display: grid; gap: 10px; margin: 0; padding: 0; list-style: none; }
        .rf-steps li { display: flex; gap: 12px; align-items: flex-start; font-size: 13.5px; color: #41546a; line-height: 1.5; }
        .rf-steps li::before { counter-increment: step; content: counter(step); width: 24px; height: 24px; border-radius: 50%; background: #101c2c; color: #fff; font-size: 12.5px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 1px; }
        .rf-shopcard { margin-top: 22px; background: #101c2c; color: #dfe7f0; border-radius: 12px; padding: 18px 20px; font-size: 13.5px; line-height: 1.75; }
        .rf-shopcard strong { color: #fff; display: block; font-size: 14.5px; margin-bottom: 5px; }
        .rf-shopcard a { color: #ffb4ad; font-weight: 700; text-decoration: none; font-size: 15px; }
      `}</style>

      <div className="rf-lp">
        <div className="container">

          {/* Reassurance strip — the three anxieties every paid visitor carries:
              cost, commitment, and response time. Answered in one glance. */}
          <div className="rf-strip">
            <span><CheckIcon /> Free quote, no obligation</span>
            <span><CheckIcon /> We reply fast, usually same day</span>
          </div>

          <div className="rf-headline" data-aos="fade-up">
            <h1>Get an honest repair quote from Scarborough&apos;s certified auto &amp; diesel shop</h1>
            <p>
              Tell us what your vehicle needs. It takes about a minute. Prefer to talk? Call{" "}
              <a href="tel:+14378364848">(437) 836-4848</a>. Open Mon to Fri, 8 AM to 6 PM.
            </p>
          </div>

          <div className="rf-grid">
            {/* Form column — first on mobile, right side on desktop.
                The form component itself is untouched. */}
            <div className="rf-mobile-first" data-aos="fade-up" data-aos-delay="80">
              <div className="rf-formcard">
                <div className="rf-formhead">
                  <strong>Request your free quote</strong>
                  <small>Your details stay private. We only use them to respond to you.</small>
                </div>
                <ServiceRequestForm />
              </div>
            </div>

            {/* Trust column — proof, process, and the local anchor */}
            <div className="rf-trustcol" data-aos="fade-up" data-aos-delay="140">
              <h2>Why drivers trust RapidFix</h2>
              <ul className="rf-points">
                <li>
                  <span className="rf-ico"><ShieldIcon /></span>
                  <div><strong>Certified auto &amp; diesel technicians</strong><span>Trained, certified technicians. Quality parts and honest service on every vehicle.</span></div>
                </li>
                <li>
                  <span className="rf-ico"><WrenchIcon /></span>
                  <div><strong>Honest, upfront pricing</strong><span>You approve the quote before any work begins. No surprises on the invoice, ever.</span></div>
                </li>
                <li>
                  <span className="rf-ico"><ClockIcon /></span>
                  <div><strong>Fast turnaround</strong><span>Same-day service available for most repairs. We know you need your vehicle back.</span></div>
                </li>
              </ul>

              <h2>What happens after you submit</h2>
              <ol className="rf-steps">
                <li>We review your request and check availability, usually within business hours the same day.</li>
                <li>You get a clear quote by phone or email, with honest advice about what your vehicle actually needs.</li>
                <li>You decide. No pressure, no obligation. Book only if the quote works for you.</li>
              </ol>

              <div className="rf-shopcard">
                <strong>RapidFix Auto &amp; Diesel Service</strong>
                112 Sinnott Rd, Scarborough, ON<br />
                Mon – Fri: 8:00 AM – 6:00 PM<br />
                <a href="tel:+14378364848">Call (437) 836-4848</a>
              </div>
            </div>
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

export default page;
