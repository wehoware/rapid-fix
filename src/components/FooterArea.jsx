import Link from "next/link";

const FooterArea = () => {
  return (
    <footer
      className="footer-wrapper footer-layout4"
      style={{ backgroundImage: "url(assets/img/bg/footer-bg2-1.png)" }}
    >
      <div className="container">
        <div className="widget-area">
          <div className="row justify-content-between">
            <div className="col-md-6 col-xl-3">
              <div className="widget footer-widget widget-about">
                <h3 className="widget_title">About Us</h3>
                <p className="footer-text mb-30">
                  Straightforward auto and diesel repair in Scarborough. Fair prices, quality work, and most repairs backed by a 12-month / 20,000 km warranty.
                </p>
                <div className="social-btn style3">
                  <Link href="https://www.facebook.com/people/RapidFix-Auto-Diesel-Repair/61592189962256/" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-label="RapidFix on Facebook">
                    <i className="fab fa-facebook-f" />
                  </Link>
                  <Link href="https://www.instagram.com/p/DaEkC23v6Tq/?igsh=bXc2enk0bnVxcWJm" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-label="RapidFix on Instagram">
                    <i className="fab fa-instagram" />
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-auto">
              <div className="widget widget_nav_menu footer-widget">
                <h3 className="widget_title">Company</h3>
                <div className="menu-all-pages-container">
                  <ul className="menu">
                    <li>
                      <Link href="/about">About</Link>
                    </li>
                    <li>
                      <Link href="/faq">FAQ</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-auto">
              <div className="widget widget_nav_menu footer-widget">
                <h3 className="widget_title">Our Services</h3>
                <div className="menu-all-pages-container">
                  <ul className="menu">
                    <li>
                      <Link href="/services">Auto Repair</Link>
                    </li>
                    <li>
                      <Link href="/services">Diesel Repair</Link>
                    </li>
                    <li>
                      <Link href="/services">Diagnostics</Link>
                    </li>
                    <li>
                      <Link href="/services">Maintenance</Link>
                    </li>
                    <li>
                      <Link href="/services">Fleet Services</Link>
                    </li>
                    <li>
                      <Link href="/services">Safety Standards Certificate</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-xl-auto">
              <div className="widget footer-widget">
                <h3 className="widget_title">Contact</h3>
                <div className="widget-contact2">
                  <div className="widget-contact-grid">
                    <div className="icon">
                      <i className="fas fa-map-marker-alt" />
                    </div>
                    <div className="contact-grid-details">
                      <p>Address</p>
                      <h6>
                        112 Sinnott Rd, Scarborough, ON M1L 4S6
                        <p />
                      </h6>
                    </div>
                  </div>
                  <div className="widget-contact-grid">
                    <div className="icon">
                      <i className="fas fa-phone-alt" />
                    </div>
                    <div className="contact-grid-details">
                      <p>Phone Number</p>
                      <h6>
                        <Link href="tel:+14378364848">(437) 836-4848</Link>
                        <p />
                      </h6>
                    </div>
                  </div>
                  <div className="widget-contact-grid">
                    <div className="icon">
                      <i className="fas fa-clock" />
                    </div>
                    <div className="contact-grid-details">
                      <p>Hours</p>
                      <h6>
                        Mon – Fri: 8:00 AM – 6:00 PM<br />
                        Sat - Sun: Closed
                        <p />
                      </h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="copyright-wrap">
        <div className="container">
          <div className="row gy-3 justify-content-md-between justify-content-center">
            <div className="col-auto align-self-center">
              <p className="copyright-text text-center">
                © <Link href="#">RapidFix</Link> {new Date().getFullYear()} | All Rights Reserved | Developed by <Link href="https://wehoware.com" target="_blank" rel="noopener noreferrer">Wehoware</Link>
              </p>
            </div>
            <div className="col-auto">
              <div className="footer-links">
                <Link href="/privacy-policy">Terms &amp; Conditions</Link>
                <Link href="/privacy-policy">Privacy Policy</Link>
                <Link href="/contact">Contact Us</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterArea;
