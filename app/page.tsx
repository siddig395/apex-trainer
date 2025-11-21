import Image from "next/image";
import ColorBends from '@/components/Colorbends';
import FaultyTerminal from '@/components/FaultyTerminal';
import Wave from '@/components/Waves'

export default function Home() {
  return (
    <main>
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">APEX<span style={{ color: 'var(--accent-color)' }}>.</span></div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact" className="btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.8rem' }}>Start Now</a>
        </div>
      </nav>

      {/* Hero */}
      <header className="hero">
        <Wave
          lineColor="#39ff14"
          backgroundColor="transparent"
          waveSpeedX={0.02}
          waveSpeedY={0.01}
          waveAmpX={40}
          waveAmpY={20}
          friction={0.9}
          tension={0.01}
          maxCursorMove={120}
          xGap={12}
          yGap={36}
          className="z-[1] opacity-50"
        />
        <div className="hero-content">
          <h3>Professional Training</h3>
          <h1>Forged in <br /><span className="highlight">Discipline</span></h1>
          <p>Achieve your dream physique with personalized coaching plans tailored to your lifestyle.</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#services" className="btn-primary">View Plans</a>
            <a href="/about-us" className="btn-outline">Learn More</a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <Image
            src="/hero.png"
            alt="Trainer"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
        </div>
      </header>

      {/* Services */}
      <section id="services" className="services">
        <div className="container">
          <h2>Choose Your Path</h2>
          <div className="services-grid">
            {/* Online Card */}
            <div className="service-card">
              <div className="service-icon">🌐</div>
              <h3>Online Coaching</h3>
              <p>Complete programming and nutrition guidance, available anywhere in the world.</p>
              <div className="price">$199<span>/month</span></div>
              <ul className="features-list">
                <li>Custom Workout Plan</li>
                <li>Macro & Meal Guidance</li>
                <li>Weekly Check-ins</li>
                <li>24/7 Support</li>
              </ul>
              <a href="#contact" className="btn-outline" style={{ width: '100%', textAlign: 'center' }}>Get Started</a>
            </div>

            {/* In Person Card */}
            <div className="service-card">
              <div className="service-icon">💪</div>
              <h3>1-on-1 Training</h3>
              <p>Intensive in-person sessions to perfect your form and push your limits.</p>
              <div className="price">$80<span>/session</span></div>
              <ul className="features-list">
                <li>60 Minute Sessions</li>
                <li>Real-time Form Correction</li>
                <li>Motivation & Accountability</li>
                <li>Post-workout Nutrition</li>
              </ul>
              <a href="#contact" className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>Book Session</a>
            </div>

            {/* Hybrid Card */}
            <div className="service-card">
              <div className="service-icon">⚡</div>
              <h3>Hybrid Program</h3>
              <p>The best of both worlds. Monthly programming plus weekly in-person sessions.</p>
              <div className="price">$350<span>/month</span></div>
              <ul className="features-list">
                <li>All Online Features</li>
                <li>4 In-Person Sessions</li>
                <li>Priority Support</li>
                <li>Advanced Analytics</li>
              </ul>
              <a href="#contact" className="btn-outline" style={{ width: '100%', textAlign: 'center' }}>Apply Now</a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="about container">
        <div className="about-image">
          {/* Placeholder for about image, reusing hero for now or just a dark box */}
          <Image
            src="/hero.png"
            alt="About Trainer"
            fill
            style={{ objectFit: 'cover', opacity: 0.6 }}
          />
        </div>
        <div className="about-content">
          <h3>Meet The Trainer</h3>
          <h2>More Than Just <span className="highlight">Reps</span></h2>
          <p>
            With over 10 years of experience in strength and conditioning, I don't just tell you what to do—I teach you why.
            My philosophy is built on sustainable habits, scientific principles, and relentless consistency.
          </p>
          <p>
            Whether you're an athlete looking to optimize performance or a beginner taking the first step,
            we build the roadmap together.
          </p>
          <div style={{ marginTop: '2rem', display: 'flex', gap: '2rem' }}>
            <div>
              <h4 style={{ fontSize: '2rem', color: 'var(--accent-color)' }}>500+</h4>
              <p style={{ margin: 0 }}>Clients Transformed</p>
            </div>
            <div>
              <h4 style={{ fontSize: '2rem', color: 'var(--accent-color)' }}>10+</h4>
              <p style={{ margin: 0 }}>Years Experience</p>
            </div>
          </div>
        </div>
      </section>
      {/* Contact */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Ready to <span className="highlight">Start?</span></h2>
          <p>Fill out the form below to schedule your consultation.</p>

          <form className="contact-form">
            <div className="form-group">
              <input type="text" placeholder="Name" />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Email" />
            </div>
            <div className="form-group">
              <select style={{ width: '100%', padding: '1rem', background: '#111', border: '1px solid #333', color: '#fff' }}>
                <option>Online Coaching</option>
                <option>1-on-1 Training</option>
                <option>Hybrid Program</option>
              </select>
            </div>
            <div className="form-group">
              <textarea rows={5} placeholder="Tell me about your goals..."></textarea>
            </div>
            <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Send Message</button>
          </form>
        </div>
      </section>

      <footer>
        <p>&copy; 2024 Apex Training. All rights reserved.</p>
      </footer>
    </main>
  );
}
