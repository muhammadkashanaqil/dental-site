import Link from "next/link";

export default function About() {
  const team = [
    {
      name: "Dr. Sophia Sterling",
      role: "Founder & Lead Cosmetic Dentist",
      bio: "Dr. Sterling graduated with honors from Columbia University College of Dental Medicine. She has spent over 15 years perfecting the art of conservative, beautiful cosmetic smiles.",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
      credentials: "D.D.S., M.S.D. | Columbia University",
    },
    {
      name: "Dr. Marcus Lee",
      role: "Specialist Orthodontist",
      bio: "Dr. Lee specializes in modern orthodontics and digital alignment. He is a premier provider of Invisalign and has treated over 2,000 alignment cases with gentle, precise care.",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop",
      credentials: "D.D.S., M.S. | NYU Dentistry",
    },
    {
      name: "Sarah Jenkins, RDH",
      role: "Lead Dental Hygienist & Wellness Specialist",
      bio: "Sarah is passionate about preventive oral health and gentle periodontal therapies. Her warm demeanor transforms clinical cleanings into a relaxing, educational experience.",
      image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=600&auto=format&fit=crop",
      credentials: "B.S. Dental Hygiene | University of Michigan",
    },
  ];

  const technologies = [
    {
      name: "3D Digital Intraoral Scanning",
      desc: "No more messy clay impressions. Our scanners create a perfect, highly-detailed 3D digital map of your mouth in under 60 seconds.",
    },
    {
      name: "Painless Laser Therapy",
      desc: "We perform gum reshaping and cavity treatments using dental lasers, minimizing bleeding, speeding up recovery, and eliminating the drill.",
    },
    {
      name: "Digital Smile Design",
      desc: "We overlay dental blueprints onto your portrait photography, letting you preview your cosmetic veneer shape and size before starting.",
    },
  ];

  return (
    <main className="main-content">
      {/* Intro Header */}
      <section className="section-alt text-center">
        <div className="container">
          <span className="section-subtitle">Our Story</span>
          <h1 className="section-title">Redefining the Dental Experience</h1>
          <p className="section-desc" style={{ marginBottom: 0 }}>
            Sterling Dental was founded with a singular vision: to combine elite medical standards with the hospitality of a boutique luxury hotel.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section">
        <div className="container grid-2 alignment-grid" style={{ alignItems: "center" }}>
          <div>
            <h2 className="philosophy-title">Artistry Meets Dental Science</h2>
            <p className="philosophy-text">
              We believe a smile is not just teeth, but a reflection of confidence and systemic health. Our treatments are designed using minimally invasive philosophies—preserving as much natural tooth structure as possible while utilizing elite ceramics that mimic natural enamel light reflection.
            </p>
            <p className="philosophy-text">
              From our clinical rooms containing warm ambient lighting to our noise-canceling headphones, every touchpoint at Sterling Dental is crafted to alleviate dental anxiety.
            </p>
            <div style={{ marginTop: "32px" }}>
              <Link href="/book" className="btn btn-primary">
                Experience Sterling Dental
              </Link>
            </div>
          </div>
          <div className="philosophy-img-frame">
            <img 
              src="https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=800&auto=format&fit=crop" 
              alt="Dr. Sterling explaining a 3D dental scan" 
              className="philosophy-img"
            />
          </div>
        </div>
      </section>

      {/* Meet the Doctors */}
      <section className="section-alt">
        <div className="container">
          <div className="text-center">
            <span className="section-subtitle">Our Specialists</span>
            <h2 className="section-title">Meet Our Clinical Team</h2>
            <p className="section-desc">
              Our clinicians are educators, researchers, and artists dedicated to ongoing dental excellence.
            </p>
          </div>

          <div className="grid-3 team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card glass-card">
                <div className="team-img-container">
                  <img src={member.image} alt={member.name} className="team-img" />
                </div>
                <div className="team-info">
                  <span className="team-credentials">{member.credentials}</span>
                  <h3 className="team-name">{member.name}</h3>
                  <span className="team-role">{member.role}</span>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <span className="section-subtitle">Innovation</span>
            <h2 className="section-title">Next-Gen Dental Technology</h2>
            <p className="section-desc">
              Advanced diagnostics translate directly into early intervention, precision fitting, and quicker recovery times.
            </p>
          </div>

          <div className="grid-3 tech-grid">
            {technologies.map((tech, index) => (
              <div key={index} className="tech-card glass-card hover-float">
                <span className="tech-badge">0{index + 1}</span>
                <h3 className="tech-title">{tech.name}</h3>
                <p className="tech-desc">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
