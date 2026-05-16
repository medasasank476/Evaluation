function Landing() {
  return (
    <>
      <header className="navbar">
        <div className="logo">Evaluation Criteria 🎓</div>
        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#" className="btn">Login/Signup</a>
        </nav>
      </header>
      <section className="hero">
        <h1>Smart Evaluation & Performance Tracking</h1>
        <p>
          A modern platform to evaluate assignments, quizzes, projects, and
          student performance with AI-powered insights.
        </p>
        <div className="hero-buttons">
          <a href="#" className="btn primary">Get Started</a>
          <a href="#" className="btn secondary">Login</a>
        </div>
      </section>
      <section id="features" className="features">
        <h2>Our Features</h2>
        <div className="feature-cards">
          <div className="card">📘 Assignment & Quiz Evaluation</div>
          <div className="card">🤖 AI Mentor Guidance</div>
          <div className="card">📊 Performance Analytics & Rankings</div>
          <div className="card">🔒 Secure Submissions (Projects, Reports, Viva)</div>
        </div>
      </section>
      <section className="dashboard-preview">
        <h2>Dashboard Preview</h2>
        <p>
          Track performance, view student rankings, and access detailed analytics
          at a glance.
        </p>
        <div className="dashboard-mockup">
          <img
            src="https://via.placeholder.com/800x400.png?text=Dashboard+Preview"
            alt="Dashboard Preview"
          />
        </div>
      </section>
      <section id="about" className="about">
        <h2>About Us</h2>
        <div className="about-grid">
          <div className="about-card">
            <h3>📘 Our Mission</h3>
            <p>
              To empower students with intelligent tools that make learning more
              effective and engaging.
            </p>
          </div>
          <div className="about-card">
            <h3>🤝 Our Vision</h3>
            <p>
              To become the most trusted AI-based academic support platform globally.
            </p>
          </div>
          <div className="about-card">
            <h3>💡 Why Choose Us?</h3>
            <p>
              We blend technology, analytics, and education to ensure growth for
              every learner.
            </p>
          </div>
        </div>
      </section>
      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p>
          We’d love to hear from you! Reach out with your questions, feedback, or
          suggestions.
        </p>

        <div className="contact-wrapper">
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea rows="5" placeholder="Your Message" required></textarea>
            <button type="submit" className="btn primary">Send Message</button>
          </form>
          <div className="contact-info">
            <h3>📞 Phone</h3>
            <p>+91 63011 24757</p>

            <h3>📧 Email</h3>
            <p>support@EvaluationCriteria.com</p>
          </div>
        </div>
      </section>
      <footer>
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#">Privacy Policy</a>
        </div>
        <p>© 2025 Evaluation Criteria Project.</p>
      </footer>
    </>
  );
}
export default Landing;
