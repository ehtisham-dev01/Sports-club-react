import { Link } from 'react-router-dom'

function About() {
  return (
    <div>
      {/* HERO */}
      <section className="about-hero">
        <div className="about-hero-pattern"></div>
        <div className="about-hero-content">
          <span className="about-badge">🏆 Est. 2005</span>
          <h1>About <span className="highlight">Sports Club</span></h1>
          <p>Two decades of passion, excellence, and athletic achievement. We are more than a club — we are a community.</p>
          <div className="about-hero-btns">
            <Link to="/services" className="link-button">Explore Services</Link>
            <Link to="/contact" className="btn-outline">Contact Us</Link>
          </div>
        </div>
        <div className="about-hero-img">
          <div className="hero-img-wrap">
            <img src="/images/image1.png" alt="Sports Club" />
            <div className="hero-img-badge">
              <span className="big-num">20+</span>
              <span>Years of Excellence</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="about-intro page-section">
        <div className="section-label">Who We Are</div>
        <h2>A Legacy of <span className="highlight">Sporting Excellence</span></h2>
        <p className="intro-text">Founded in 2005, Sports Club has grown from a small local gymnasium into one of the region's most respected multi-sport facilities.</p>
        <div className="intro-features">
          <div className="intro-feature"><span>🏅</span><p>Professional Coaches</p></div>
          <div className="intro-feature"><span>🎯</span><p>Goal-Driven Training</p></div>
          <div className="intro-feature"><span>🤝</span><p>Strong Community</p></div>
          <div className="intro-feature"><span>🏟️</span><p>World-Class Facilities</p></div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="mission-section page-section">
        <div className="mission-grid">
          <div className="mission-card mission-card--green">
            <div className="mission-icon">🎯</div>
            <h3>Our Mission</h3>
            <p>To inspire and empower every member to reach their full athletic potential through expert coaching and an inclusive community.</p>
            <ul className="mission-list">
              <li>✅ Inclusive sports for all ages</li>
              <li>✅ Expert-led training programs</li>
              <li>✅ Safe and welcoming environment</li>
            </ul>
          </div>
          <div className="mission-card mission-card--blue">
            <div className="mission-icon">🔭</div>
            <h3>Our Vision</h3>
            <p>To become the leading sports club in the region by 2030, recognized for producing champion athletes and hosting international events.</p>
            <ul className="mission-list">
              <li>🌟 National-level competitions</li>
              <li>🌟 International standard facilities</li>
              <li>🌟 10,000+ active members</li>
            </ul>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats-section">
        <div className="stats-bg"></div>
        <div className="stats-content page-section">
          <div className="section-label light">Our Numbers</div>
          <h2 style={{ color: '#fff' }}>Achievements That <span style={{ color: '#F9A826' }}>Speak Loudly</span></h2>
          <div className="stats-grid">
            {[
              { icon: '👥', num: '1,248', label: 'Total Members' },
              { icon: '🏃', num: '342', label: 'Active Players' },
              { icon: '🏆', num: '87%', label: 'Win Rate' },
              { icon: '🎓', num: '48', label: 'Pro Coaches' },
              { icon: '⚽', num: '24', label: 'Registered Teams' },
              { icon: '📅', num: '20+', label: 'Years Active' },
            ].map((s, i) => (
              <div className="stat-box" key={i}>
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-num">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SPORTS GRID */}
      <section className="sports-section page-section">
        <div className="section-label">What We Offer</div>
        <h2>Sports &amp; <span className="highlight">Disciplines</span></h2>
        <div className="sports-grid">
          {[
            { emoji: '⚽', name: 'Football', desc: '5-a-side, 11-a-side, youth leagues' },
            { emoji: '🎾', name: 'Tennis', desc: 'Indoor & outdoor courts, coaching' },
            { emoji: '🏊', name: 'Swimming', desc: 'Olympic pool, competitive training' },
            { emoji: '🏏', name: 'Cricket', desc: 'Net sessions, full ground matches' },
            { emoji: '🏀', name: 'Basketball', desc: '3x3 and full-court games, leagues' },
            { emoji: '🥊', name: 'Boxing', desc: 'Fitness boxing, sparring sessions' },
            { emoji: '🏋️', name: 'Gym & Fitness', desc: '24/7 equipped gym, personal training' },
            { emoji: '🏸', name: 'Badminton', desc: '4 indoor courts, tournaments' },
          ].map((s, i) => (
            <div className="sport-card" key={i}>
              <div className="sport-emoji">{s.emoji}</div>
              <h4>{s.name}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* COACHES */}
      <section className="team-section page-section">
        <div className="section-label">Our People</div>
        <h2>Meet Our <span className="highlight">Head Coaches</span></h2>
        <div className="team-grid">
          {[
            { initials: 'MR', name: 'Marcus Reid', role: 'Head Football Coach', desc: '15 years coaching experience, former national team midfielder.', gradient: 'linear-gradient(135deg,#2E7D32,#66BB6A)', award: '🏆 3x League Title' },
            { initials: 'SA', name: 'Sofia Ahmed', role: 'Head Tennis Coach', desc: 'ITF certified coach, former top-50 ranked player internationally.', gradient: 'linear-gradient(135deg,#1565C0,#42A5F5)', award: '🎾 ITF Certified' },
            { initials: 'JK', name: 'James Karimi', role: 'Fitness & Gym Director', desc: 'Certified strength & conditioning specialist with 12 years experience.', gradient: 'linear-gradient(135deg,#F9A826,#FFD54F)', award: '💪 NSCA Certified' },
            { initials: 'LP', name: 'Lena Park', role: 'Head Swimming Coach', desc: 'Olympic-level swimmer turned coach, specializing in competitive training.', gradient: 'linear-gradient(135deg,#C62828,#EF5350)', award: '🏊 Olympic Alumna' },
          ].map((c, i) => (
            <div className="team-card" key={i}>
              <div className="team-avatar" style={{ background: c.gradient }}><span>{c.initials}</span></div>
              <h4>{c.name}</h4>
              <span className="team-role">{c.role}</span>
              <p>{c.desc}</p>
              <div className="team-socials"><span>{c.award}</span></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default About
