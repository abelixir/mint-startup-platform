// src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';   // ← Added this
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <h2>DIH Ethiopia</h2>
            <span className="tagline">Digital Innovation Hub</span>
          </div>
          
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#initiatives">Initiatives</a></li>
            <li><a href="#startups">Startups</a></li>
            <li><a href="#events">Events</a></li>
            <li><a href="#community">Community</a></li>
          </ul>
          
          <div className="nav-actions">
            <button 
              className="btn btn-outline" 
              onClick={() => window.location.href = '/login'}
            >
              Login
            </button>
            
            {/* Changed this button to link to Register */}
            <Link to="/register" className="btn btn-primary">
              Join the Hub
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Empowering Ethiopia's <span className="highlight">Digital Future</span>
            </h1>
            <p className="hero-subtitle">
              The Digital Innovation Hub for Ethiopia — where ideas become impact.
              Connecting innovators, startups, investors, and mentors to build a thriving tech ecosystem.
            </p>
            
            <div className="hero-buttons">
              <button className="btn btn-primary btn-large">Explore Opportunities</button>
              <button className="btn btn-outline btn-large">Watch Video</button>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <h3>150+</h3>
                <p>Startups Supported</p>
              </div>
              <div className="stat">
                <h3>45</h3>
                <p>Events Hosted</p>
              </div>
              <div className="stat">
                <h3>12K+</h3>
                <p>Community Members</p>
              </div>
            </div>
          </div>
          
          <div className="hero-image">
            <img
              src="https://picsum.photos/id/1015/800/600"
              alt="Digital Innovation in Ethiopia"
            />
          </div>
        </div>
      </section>

      {/* The rest of your code remains exactly the same */}
      {/* About Section */}
      <section id="about" className="about">
        <div className="section-container">
          <div className="section-header">
            <h2>About DIH Ethiopia</h2>
            <p>Driving digital transformation across Ethiopia through innovation, collaboration, and opportunity.</p>
          </div>
          <div className="about-grid">
            <div className="about-card">
              <div className="icon">🚀</div>
              <h3>Innovation Hub</h3>
              <p>State-of-the-art co-working spaces, makerspaces, and tech labs in Addis Ababa and regional hubs.</p>
            </div>
            <div className="about-card">
              <div className="icon">🤝</div>
              <h3>Ecosystem Building</h3>
              <p>Bridging startups, enterprises, government, and academia to create sustainable digital solutions.</p>
            </div>
            <div className="about-card">
              <div className="icon">🌍</div>
              <h3>National Impact</h3>
              <p>Fostering inclusive innovation that addresses Ethiopia's unique challenges and opportunities.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Initiatives */}
      <section id="initiatives" className="initiatives">
        <div className="section-container">
          <div className="section-header">
            <h2>Our Initiatives</h2>
          </div>
          <div className="initiatives-grid">
            <div className="initiative-card">
              <h3>Startup Accelerator</h3>
              <p>6-month intensive program with mentorship, funding access, and market validation support.</p>
              <button className="btn btn-small">Apply Now</button>
            </div>
            <div className="initiative-card">
              <h3>Tech Talent Program</h3>
              <p>Skill development bootcamps focused on AI, blockchain, mobile development, and digital entrepreneurship.</p>
              <button className="btn btn-small">Join Training</button>
            </div>
            <div className="initiative-card">
              <h3>Innovation Challenges</h3>
              <p>Solve real problems in agriculture, health, education, and fintech through open innovation challenges.</p>
              <button className="btn btn-small">View Challenges</button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Startups */}
      <section id="startups" className="startups">
        <div className="section-container">
          <div className="section-header">
            <h2>Featured Startups</h2>
            <p>Meet the innovators shaping Ethiopia's future</p>
          </div>
          <div className="startups-grid">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="startup-card">
                <div className="startup-logo">
                  <img src={`https://picsum.photos/id/${100 + i}/120/120`} alt="Startup" />
                </div>
                <h4>EthioTech {i}</h4>
                <p>Revolutionizing {['AgriTech', 'FinTech', 'HealthTech', 'EdTech'][i-1]}</p>
                <span className="tag">Funded</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="cta-content">
          <h2>Ready to Innovate?</h2>
          <p>Become part of Ethiopia's digital transformation journey</p>
          <button className="btn btn-primary btn-large">Join the Community Today</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-col">
            <h3>DIH Ethiopia</h3>
            <p>Ministry of Innovation &amp; Technology Startup Ecosystem Platform</p>
          </div>
          
          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="#">About Us</a>
            <a href="#">Programs</a>
            <a href="#">Resources</a>
            <a href="#">Contact</a>
          </div>
          
          <div className="footer-col">
            <h4>Contact Us</h4>
            <p>Addis Ababa, Ethiopia</p>
            <p>info@dih.gov.et</p>
            <p>+251 911 234 567</p>
          </div>
          
          <div className="footer-col">
            <h4>Follow Us</h4>
            <div className="social-links">
              <span>𝕏</span>
              <span>LinkedIn</span>
              <span>Facebook</span>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Digital Innovation Hub for Ethiopia. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;