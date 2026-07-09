"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

// Sub-component that accesses search params
function BookingWizard() {
  const searchParams = useSearchParams();
  
  const allServices = [
    "Comprehensive Examination & 3D Scan",
    "Premium Hygiene Cleaning & Airflow Polish",
    "White Composite Filings",
    "Root Canal Therapy (Microscopic)",
    "Handcrafted Porcelain Veneers (per tooth)",
    "Laser Teeth Whitening (In-Office)",
    "Cosmetic Bonding",
    "Single Dental Implant (Titanium/Zirconia)",
    "Porcelain Crown / Onlay",
    "All-on-4 Full Arch Reconstruction",
    "Invisalign® Clear Aligners (Full Course)",
    "Invisalign® Express (Minor alignment)"
  ];

  const doctors = [
    { name: "Any Available Specialist", id: "any" },
    { name: "Dr. Sophia Sterling (Cosmetic)", id: "sterling" },
    { name: "Dr. Marcus Lee (Orthodontics)", id: "lee" }
  ];

  const timeSlots = ["09:00 AM", "10:30 AM", "11:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

  // Wizard Steps: 1 = Services, 2 = Date & Time & Dr, 3 = Personal Info, 4 = Success
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState("any");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    notes: ""
  });

  // Pre-fill services from query params
  useEffect(() => {
    const servicesParam = searchParams.get("services");
    if (servicesParam) {
      const decodedServices = servicesParam.split(",");
      const validServices = decodedServices.filter(s => allServices.includes(s));
      setSelectedServices(validServices);
    }
  }, [searchParams]);

  const handleToggleService = (service: string) => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter(s => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const nextStep = () => {
    if (step === 1 && selectedServices.length === 0) {
      alert("Please select at least one service to continue.");
      return;
    }
    if (step === 2 && (!bookingDate || !bookingTime)) {
      alert("Please select both a date and a time slot.");
      return;
    }
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill in all required contact details.");
      return;
    }
    setStep(4);
  };

  // Render Steps
  return (
    <div className="booking-container glass-card">
      {/* Step Indicator */}
      {step < 4 && (
        <div className="step-indicator flex-between">
          <div className={`step-dot ${step >= 1 ? "active" : ""}`}>
            <span className="dot-num">1</span>
            <span className="dot-label">Services</span>
          </div>
          <div className="step-line"></div>
          <div className={`step-dot ${step >= 2 ? "active" : ""}`}>
            <span className="dot-num">2</span>
            <span className="dot-label">Schedule</span>
          </div>
          <div className="step-line"></div>
          <div className={`step-dot ${step >= 3 ? "active" : ""}`}>
            <span className="dot-num">3</span>
            <span className="dot-label">Details</span>
          </div>
        </div>
      )}

      {/* STEP 1: Services Selection */}
      {step === 1 && (
        <div className="animate-fade-in-up">
          <h2 className="step-title">Select Your Treatments</h2>
          <p className="step-desc">Choose the dental procedures you wish to book. You can select multiple items.</p>
          
          <div className="services-checklist">
            {allServices.map((service, index) => (
              <label key={index} className={`checklist-item flex-between ${selectedServices.includes(service) ? "checked" : ""}`}>
                <span className="checklist-text">{service}</span>
                <input
                  type="checkbox"
                  checked={selectedServices.includes(service)}
                  onChange={() => handleToggleService(service)}
                  className="checklist-checkbox"
                />
              </label>
            ))}
          </div>

          <div className="step-actions flex-between" style={{ marginTop: "30px" }}>
            <span></span>
            <button className="btn btn-primary" onClick={nextStep}>
              Next Step &rarr;
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Doctor, Date, and Time */}
      {step === 2 && (
        <div className="animate-fade-in-up">
          <h2 className="step-title">Choose Practitioner & Schedule</h2>
          <p className="step-desc">Select your preferred clinician, appointment date, and available time slot.</p>

          <div className="form-group">
            <label className="form-label">Select Practitioner</label>
            <select
              className="form-select"
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
            >
              {doctors.map(doc => (
                <option key={doc.id} value={doc.id}>{doc.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Select Date</label>
            <input
              type="date"
              className="form-input"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Available Time Slots</label>
            <div className="time-slots-grid">
              {timeSlots.map((time, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`btn ${bookingTime === time ? "btn-primary" : "btn-secondary"} time-slot-btn`}
                  onClick={() => setBookingTime(time)}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div className="step-actions flex-between" style={{ marginTop: "40px" }}>
            <button className="btn btn-secondary" onClick={prevStep}>
              &larr; Back
            </button>
            <button className="btn btn-primary" onClick={nextStep}>
              Next Step &rarr;
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Contact details */}
      {step === 3 && (
        <form onSubmit={handleSubmit} className="animate-fade-in-up">
          <h2 className="step-title">Your Contact Details</h2>
          <p className="step-desc">Provide your information so we can confirm your booking reservation.</p>

          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input
              type="text"
              name="fullName"
              required
              placeholder="e.g. John Doe"
              className="form-input"
              value={formData.fullName}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address *</label>
            <input
              type="email"
              name="email"
              required
              placeholder="e.g. john@example.com"
              className="form-input"
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Phone Number *</label>
            <input
              type="tel"
              name="phone"
              required
              placeholder="e.g. +1 (555) 123-4567"
              className="form-input"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Add Note / Symptoms (Optional)</label>
            <textarea
              name="notes"
              placeholder="Let us know if you have any sensitivities or specific concerns..."
              className="form-textarea"
              value={formData.notes}
              onChange={handleInputChange}
            />
          </div>

          <div className="step-actions flex-between" style={{ marginTop: "40px" }}>
            <button type="button" className="btn btn-secondary" onClick={prevStep}>
              &larr; Back
            </button>
            <button type="submit" className="btn btn-gold">
              Confirm & Book Visit
            </button>
          </div>
        </form>
      )}

      {/* STEP 4: Success State */}
      {step === 4 && (
        <div className="text-center booking-success animate-fade-in-up">
          <span className="success-icon">✦</span>
          <h2 className="success-title">Appointment Confirmed!</h2>
          <p className="success-desc">
            Thank you, <strong>{formData.fullName}</strong>. Your request has been logged successfully. A confirmation message and calendar invite have been dispatched to <strong>{formData.email}</strong>.
          </p>

          <div className="success-summary-box glass-card text-left">
            <h3 className="summary-title">Reservation Summary</h3>
            <ul className="summary-list">
              <li>
                <strong>Practitioner:</strong> {doctors.find(d => d.id === selectedDoctor)?.name}
              </li>
              <li>
                <strong>Date & Time:</strong> {bookingDate} at {bookingTime}
              </li>
              <li>
                <strong>Services:</strong>
                <ul className="summary-sublist">
                  {selectedServices.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>

          <Link href="/" className="btn btn-primary" style={{ marginTop: "30px" }}>
            Return to Home
          </Link>
        </div>
      )}
    </div>
  );
}

export default function Book() {
  return (
    <main className="main-content">
      {/* Intro Header */}
      <section className="section-alt text-center" style={{ padding: "80px 0 50px 0" }}>
        <div className="container">
          <span className="section-subtitle">Reservations</span>
          <h1 className="section-title">Schedule Your Consultation</h1>
          <p className="section-desc" style={{ marginBottom: 0 }}>
            Select your desired treatments, choose a convenient date, and complete your reservation in four simple steps.
          </p>
        </div>
      </section>

      {/* Booking Form Area */}
      <section className="section" style={{ padding: "0 0 100px 0" }}>
        <div className="container flex-center">
          <Suspense fallback={<div className="glass-card text-center">Loading Booking Portal...</div>}>
            <BookingWizard />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
