"use client";

import { useState } from "react";
import Link from "next/link";

export default function Services() {
  const serviceCategories = [
    {
      id: "general",
      title: "General & Preventive",
      description: "Fundamental treatments aimed at maintaining dental health, resolving infections, and preventing cavities.",
      items: [
        { name: "Comprehensive Examination & 3D Scan", price: 180, desc: "Thorough review of teeth, gums, and oral tissue with a complete 3D digital model." },
        { name: "Premium Hygiene Cleaning & Airflow Polish", price: 150, desc: "High-end scaling, stain removal, and polishing using pain-free Airflow technology." },
        { name: "White Composite Filings", price: 250, desc: "Durable, mercury-free composite fillings matched to your natural tooth shade." },
        { name: "Root Canal Therapy (Microscopic)", price: 950, desc: "Precise cleaning and sealing of infected root canals using digital magnification." },
      ],
    },
    {
      id: "cosmetic",
      title: "Cosmetic & Veneers",
      description: "Artistic smile enhancements utilizing premium materials to reshape, align, and whiten teeth.",
      items: [
        { name: "Handcrafted Porcelain Veneers (per tooth)", price: 1800, desc: "Ultra-thin, custom-glazed porcelain shells bonded to the tooth surface for a perfect smile." },
        { name: "Laser Teeth Whitening (In-Office)", price: 650, desc: "Advanced laser whitening system that brightens teeth up to 8 shades in a single hour." },
        { name: "Cosmetic Bonding", price: 350, desc: "Fast repair of minor chips, gaps, or tooth discoloration using composite resin." },
      ],
    },
    {
      id: "implants",
      title: "Implants & Reconstruction",
      description: "Permanent replacements for missing teeth that look, feel, and function like natural teeth.",
      items: [
        { name: "Single Dental Implant (Titanium/Zirconia)", price: 3800, desc: "Complete implant post, custom abutment, and premium crown placement." },
        { name: "Porcelain Crown / Onlay", price: 1200, desc: "Full-coverage crown designed to strengthen cracked or heavily restored teeth." },
        { name: "All-on-4 Full Arch Reconstruction", price: 15000, desc: "Complete restorative arch supported by four state-of-the-art dental implants." },
      ],
    },
    {
      id: "orthodontics",
      title: "Modern Alignment",
      description: "Discreet and efficient tooth alignment systems for teenagers and adults.",
      items: [
        { name: "Invisalign® Clear Aligners (Full Course)", price: 5500, desc: "Custom sequence of clear, removable aligners engineered for comfortable tooth movement." },
        { name: "Invisalign® Express (Minor alignment)", price: 3200, desc: "Short-term alignment program for correcting minor cosmetic crowding or spacing issues." },
      ],
    },
  ];

  // Estimator State
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const handleToggleService = (name: string) => {
    if (selectedServices.includes(name)) {
      setSelectedServices(selectedServices.filter((s) => s !== name));
    } else {
      setSelectedServices([...selectedServices, name]);
    }
  };

  const getServicePrice = (name: string): number => {
    for (const cat of serviceCategories) {
      const match = cat.items.find((item) => item.name === name);
      if (match) return match.price;
    }
    return 0;
  };

  const totalEstimate = selectedServices.reduce(
    (sum, name) => sum + getServicePrice(name),
    0
  );

  return (
    <main className="main-content">
      {/* Page Header */}
      <section className="section-alt text-center">
        <div className="container">
          <span className="section-subtitle">Treatments</span>
          <h1 className="section-title">Services & Transparent Pricing</h1>
          <p className="section-desc" style={{ marginBottom: 0 }}>
            We believe in honest, transparent pricing. Review our clinical services below and customize your smile investment.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <div className="services-list-grid">
            {serviceCategories.map((category) => (
              <div key={category.id} id={category.id} className="category-block">
                <div className="category-header">
                  <h2 className="category-title">{category.title}</h2>
                  <p className="category-desc">{category.description}</p>
                </div>
                <div className="treatment-items-list">
                  {category.items.map((item, idx) => (
                    <div key={idx} className="treatment-row flex-between glass-card">
                      <div className="treatment-info">
                        <h3 className="treatment-name">{item.name}</h3>
                        <p className="treatment-desc">{item.desc}</p>
                      </div>
                      <div className="treatment-price-action flex-center">
                        <span className="treatment-price">from ${item.price.toLocaleString()}</span>
                        <button
                          className={`btn ${
                            selectedServices.includes(item.name)
                              ? "btn-primary"
                              : "btn-secondary"
                          } btn-select-treatment`}
                          onClick={() => handleToggleService(item.name)}
                        >
                          {selectedServices.includes(item.name) ? "Selected ✓" : "Add to Estimate"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Estimator Drawer/Section */}
      <section className="section-alt estimator-section">
        <div className="container">
          <div className="estimator-box glass-card grid-2">
            <div className="estimator-left">
              <span className="section-subtitle">Interactive Calculator</span>
              <h2 className="estimator-title">Your Custom Estimate</h2>
              <p className="estimator-desc">
                Select treatments from the list above to calculate your mock treatment cost. Speak with Dr. Sterling for a clinical review and tailored plan.
              </p>

              {selectedServices.length === 0 ? (
                <div className="estimator-empty-state">
                  <p>No treatments selected. Click "Add to Estimate" above to begin.</p>
                </div>
              ) : (
                <ul className="selected-items-list">
                  {selectedServices.map((name) => (
                    <li key={name} className="selected-item flex-between">
                      <span className="selected-item-name">{name}</span>
                      <span className="selected-item-price">${getServicePrice(name).toLocaleString()}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="estimator-right flex-center">
              <div className="estimate-pricing-card glass-card text-center">
                <span className="estimate-total-label">Estimated Total Investment</span>
                <span className="estimate-total-price">${totalEstimate.toLocaleString()}</span>
                <p className="estimate-disclaimer">
                  *Disclaimer: This is a guide only. Total cost will be aligned upon clinical examination.
                </p>
                <Link
                  href={{
                    pathname: "/book",
                    query: { services: selectedServices.join(",") },
                  }}
                  className="btn btn-gold estimate-book-btn"
                  style={{ width: "100%", marginTop: "24px" }}
                >
                  Book with Selected Treatments
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
