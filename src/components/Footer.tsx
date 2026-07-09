import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="grid-4 footer-grid">
          {/* Column 1: Info & Brand */}
          <div className="footer-col brand-col">
            <Link href="/" className="logo-container footer-logo">
              <span className="logo-icon">✦</span>
              <span className="logo-text">Sterling<span className="logo-subtext">Dental</span></span>
            </Link>
            <p className="footer-tagline">
              Providing exceptional dental care with modern, state-of-the-art procedures and premium patient comfort.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" aria-label="Facebook">FB</a>
              <a href="#" className="social-link" aria-label="Instagram">IG</a>
              <a href="#" className="social-link" aria-label="Twitter">TW</a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">Meet the Team</Link></li>
              <li><Link href="/services">Treatments & Pricing</Link></li>
              <li><Link href="/book">Book Appointment</Link></li>
              <li><Link href="/contact">Location & Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Treatments */}
          <div className="footer-col">
            <h3 className="footer-title">Treatments</h3>
            <ul className="footer-links">
              <li><Link href="/services#general">General Dentistry</Link></li>
              <li><Link href="/services#cosmetic">Cosmetic Dentistry</Link></li>
              <li><Link href="/services#orthodontics">Orthodontics</Link></li>
              <li><Link href="/services#implants">Dental Implants</Link></li>
              <li><Link href="/services#pediatric">Pediatric Care</Link></li>
            </ul>
          </div>

          {/* Column 4: Hours & Contact */}
          <div className="footer-col contact-col">
            <h3 className="footer-title">Contact Us</h3>
            <ul className="footer-contact-info">
              <li>
                <span className="contact-icon">📍</span>
                <span className="contact-text">100 Sterling Avenue, Suite 400, New York, NY 10001</span>
              </li>
              <li>
                <span className="contact-icon">📞</span>
                <a href="tel:+15557837546" className="contact-text">+1 (555) STERLING</a>
              </li>
              <li>
                <span className="contact-icon">✉️</span>
                <a href="mailto:info@sterlingdental.com" className="contact-text">info@sterlingdental.com</a>
              </li>
            </ul>
            <div className="footer-hours">
              <span className="hours-label">Mon - Fri:</span> 8:00 AM - 6:00 PM <br />
              <span className="hours-label">Sat:</span> 9:00 AM - 2:00 PM <br />
              <span className="hours-label">Sun:</span> Closed
            </div>
          </div>
        </div>

        <div className="footer-bottom flex-between">
          <p className="copyright">
            &copy; {currentYear} Sterling Dental Clinic. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
