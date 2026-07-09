import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const highlights = [
    {
      icon: "🦷",
      title: "State-of-the-Art Tech",
      description: "From 3D digital imaging to painless laser therapy, we use advanced technology for precise, comfortable treatments.",
    },
    {
      icon: "✨",
      title: "Cosmetic Excellence",
      description: "Rejuvenate your smile with premium veneers, laser whitening, and invisalign tailored to your face structure.",
    },
    {
      icon: "🛡️",
      title: "Patient Comfort First",
      description: "Relax in our glassmorphic, spa-like dental suites equipped with noise-canceling headphones and warm aromatherapy.",
    },
    {
      icon: "⏰",
      title: "Emergency Care 24/7",
      description: "Sudden dental pain or accidents? Our emergency team is on call day and night to provide immediate relief.",
    },
  ];

  const featuredServices = [
    {
      tag: "Prevention",
      title: "General & Preventive Care",
      desc: "Maintain pristine oral health with comprehensive cleanings, sealants, digital X-rays, and customized hygiene plans.",
      link: "/services#general",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop",
    },
    {
      tag: "Aesthetics",
      title: "Cosmetic Smile Makeovers",
      desc: "Achieve the smile of your dreams using custom-designed porcelain veneers, bonding, and professional whitening.",
      link: "/services#cosmetic",
      image: "https://images.unsplash.com/photo-1579684389782-64d84b5e905d?q=80&w=600&auto=format&fit=crop",
    },
    {
      tag: "Alignment",
      title: "Modern Orthodontics",
      desc: "Straighten your teeth discretely with Invisalign clear aligners, engineered for quick, comfortable results.",
      link: "/services#orthodontics",
      image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=600&auto=format&fit=crop",
    },
  ];

  const reviews = [
    {
      stars: "★★★★★",
      text: "The most premium dental clinic I have ever visited. The glassmorphic design and spa-like atmosphere completely cured my dentist anxiety. Dr. Sterling is an absolute artist!",
      author: "Marcus Vance",
      role: "Veneers Patient",
    },
    {
      stars: "★★★★★",
      text: "My Invisalign treatment was incredibly smooth. They use 3D modeling so you see your final smile before you even start. Truly modern and professional practice.",
      author: "Elena Rostova",
      role: "Invisalign Patient",
    },
    {
      stars: "★★★★★",
      text: "I called at 10 PM on a Sunday with an excruciating toothache, and they saw me immediately. The emergency treatment was quick, completely painless, and saved my tooth.",
      author: "Jonathan Pierce",
      role: "Emergency Patient",
    },
  ];

  return (
    <main className="main-content">
      {/* 1. Hero Section */}
      <section className="hero-section flex-center">
        <div className="hero-bg-gradient"></div>
        <div className="container grid-2 hero-grid">
          <div className="hero-content animate-fade-in-up">
            <span className="section-subtitle">Welcome to Sterling Dental</span>
            <h1 className="hero-title">
              Crafting Healthy, <br />
              <span className="text-gradient">Stunning Smiles</span> <br />
              With Artistry & Tech
            </h1>
            <p className="hero-desc">
              Experience the pinnacle of dental care in our luxury state-of-the-art clinic. Under the leadership of Dr. Sophia Sterling, we blend advanced clinical science with aesthetic precision.
            </p>
            <div className="hero-actions">
              <Link href="/book" className="btn btn-primary">
                Book Your Visit
              </Link>
              <Link href="/services" className="btn btn-secondary">
                Explore Treatments
              </Link>
            </div>
            
            <div className="hero-quick-trust">
              <span className="trust-avatar-group">👤👤👤👤</span>
              <span className="trust-text">Trusted by 12k+ Happy Patients</span>
            </div>
          </div>
          
          <div className="hero-image-area flex-center animate-fade-in-up delay-2">
            <div className="hero-image-frame">
              {/* Using a premium Unsplash image showing a modern, luxury dental clinic office */}
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=800&auto=format&fit=crop" 
                alt="Sterling Dental Clinic Office" 
                className="hero-image" 
              />
              <div className="floating-card glass-card hover-float">
                <span className="floating-card-icon">✦</span>
                <div className="floating-card-info">
                  <span className="floating-card-title">Next-Gen Clinic</span>
                  <span className="floating-card-subtitle">Zero Pain Tech</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item text-center">
              <span className="stat-num">15+</span>
              <span className="stat-label">Years of Artistry</span>
            </div>
            <div className="stat-item text-center">
              <span className="stat-num">12k+</span>
              <span className="stat-label">Happy Patient Smiles</span>
            </div>
            <div className="stat-item text-center">
              <span className="stat-num">99%</span>
              <span className="stat-label">Success Rate</span>
            </div>
            <div className="stat-item text-center">
              <span className="stat-num">5.0</span>
              <span className="stat-label">Google Rating (450+ reviews)</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us (Highlights) */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-subtitle">Why Sterling Dental</span>
            <h2 className="section-title">The Sterling Standard of Care</h2>
            <p className="section-desc">
              We have redesigned the dentist visit from the ground up, prioritizing your physical comfort, peace of mind, and treatment durability.
            </p>
          </div>

          <div className="grid-4 highlights-grid">
            {highlights.map((item, index) => (
              <div key={index} className="glass-card highlight-card hover-float">
                <span className="highlight-icon">{item.icon}</span>
                <h3 className="highlight-title">{item.title}</h3>
                <p className="highlight-desc">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Services Preview */}
      <section className="section-alt">
        <div className="container">
          <div className="text-center">
            <span className="section-subtitle">Treatments</span>
            <h2 className="section-title">Our Premium Dental Services</h2>
            <p className="section-desc">
              Comprehensive dental care leveraging advanced prosthetics, cosmetic mapping, and conservative intervention.
            </p>
          </div>

          <div className="grid-3 services-preview-grid">
            {featuredServices.map((service, index) => (
              <div key={index} className="service-preview-card glass-card">
                <div className="service-img-container">
                  <img src={service.image} alt={service.title} className="service-img" />
                  <span className="service-tag">{service.tag}</span>
                </div>
                <div className="service-info-area">
                  <h3 className="service-card-title">{service.title}</h3>
                  <p className="service-card-desc">{service.desc}</p>
                  <Link href={service.link} className="btn-text">
                    Learn More &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center services-view-all">
            <Link href="/services" className="btn btn-secondary">
              View All Treatments & Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Patient Testimonials */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-subtitle">Testimonials</span>
            <h2 className="section-title">Loved by Our Patients</h2>
            <p className="section-desc">
              Hear about the premium treatment journeys and life-changing smiles we have helped craft.
            </p>
          </div>

          <div className="grid-3 reviews-grid">
            {reviews.map((review, index) => (
              <div key={index} className="review-card glass-card hover-float">
                <span className="review-stars">{review.stars}</span>
                <p className="review-text">"{review.text}"</p>
                <div className="review-author-info">
                  <span className="review-author">{review.author}</span>
                  <span className="review-role">{review.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call To Action (Booking Teaser) */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box glass-card text-center animate-fade-in-up">
            <span className="cta-subtitle">Ready to Begin?</span>
            <h2 className="cta-title">Schedule Your Consultation Today</h2>
            <p className="cta-desc">
              Take the first step towards a healthier, more confident smile. Book an appointment online in under 2 minutes, or give our dental office a call.
            </p>
            <div className="cta-buttons">
              <Link href="/book" className="btn btn-gold">
                Book Appointment Online
              </Link>
              <a href="tel:+15557837546" className="btn btn-secondary" style={{ borderColor: "rgba(255,255,255,0.3)" }}>
                Call Us: +1 (555) STERLING
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
