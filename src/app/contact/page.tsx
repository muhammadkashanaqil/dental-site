"use client";

import { useState } from "react";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }
    setFormSubmitted(true);
  };

  return (
    <main className="main-content">
      {/* Intro Header */}
      <section className="section-alt text-center">
        <div className="container">
          <span className="section-subtitle">Get In Touch</span>
          <h1 className="section-title">We'd Love to Hear From You</h1>
          <p className="section-desc" style={{ marginBottom: 0 }}>
            Have questions about a treatment, financing, or our clinic? Contact our concierge team below.
          </p>
        </div>
      </section>

      {/* Form and Info Section */}
      <section className="section">
        <div className="container grid-2 contact-grid">
          {/* Left Column: Form */}
          <div className="glass-card contact-form-card">
            {formSubmitted ? (
              <div className="text-center contact-success animate-fade-in-up">
                <span className="success-icon" style={{ fontSize: "3rem", marginBottom: "16px" }}>✉️</span>
                <h2 className="success-title" style={{ fontSize: "1.8rem" }}>Message Sent!</h2>
                <p className="success-desc">
                  Thank you, <strong>{formData.name}</strong>. Your message has been received. Our patient coordinator will contact you shortly at <strong>{formData.email}</strong>.
                </p>
                <button className="btn btn-primary" onClick={() => setFormSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="animate-fade-in-up">
                <h2 className="contact-title">Send a Message</h2>
                <p className="contact-desc-form">Fill out the form below and we will respond within 24 business hours.</p>

                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Jane Doe"
                    className="form-input"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="e.g. jane@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="e.g. Cosmetic Consultation Inquiry"
                    className="form-input"
                    value={formData.subject}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Message *</label>
                  <textarea
                    name="message"
                    required
                    placeholder="How can we help you?"
                    className="form-textarea"
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: "100%", marginTop: "16px" }}>
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Info & Map */}
          <div className="contact-info-area">
            {/* Info Card */}
            <div className="glass-card info-card hover-float">
              <h2 className="info-card-title">Clinic Details</h2>
              <ul className="info-details-list">
                <li>
                  <span className="info-icon">📍</span>
                  <div className="info-text-group">
                    <strong>Address:</strong>
                    <span>100 Sterling Avenue, Suite 400, New York, NY 10001</span>
                  </div>
                </li>
                <li>
                  <span className="info-icon">📞</span>
                  <div className="info-text-group">
                    <strong>Phone:</strong>
                    <a href="tel:+15557837546" className="link-underlined">+1 (555) STERLING</a>
                  </div>
                </li>
                <li>
                  <span className="info-icon">✉️</span>
                  <div className="info-text-group">
                    <strong>Email:</strong>
                    <a href="mailto:info@sterlingdental.com" className="link-underlined">info@sterlingdental.com</a>
                  </div>
                </li>
              </ul>

              <div className="info-divider"></div>

              <h3 className="info-subtitle">Concierge Hours</h3>
              <div className="hours-block">
                <span className="hours-row"><strong>Monday - Friday:</strong> 8:00 AM - 6:00 PM</span>
                <span className="hours-row"><strong>Saturday:</strong> 9:00 AM - 2:00 PM</span>
                <span className="hours-row"><strong>Sunday:</strong> Closed (Emergency On-Call)</span>
              </div>
            </div>

            {/* Map Placeholder Graphic */}
            <div className="glass-card map-card hover-float">
              <div className="map-placeholder">
                <div className="map-glow"></div>
                <div className="map-marker flex-center">✦</div>
                <div className="map-details text-center">
                  <span className="map-address-title">Sterling Dental Clinic</span>
                  <span className="map-address-sub">100 Sterling Avenue, NY</span>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold btn-map"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
