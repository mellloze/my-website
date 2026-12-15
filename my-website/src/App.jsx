
import { useState } from "react";
import "./App.css";

function App() {
  const [surprise, setSurprise] = useState(false);

  return (
    <div className="website">

      <nav className="navbar">
        <h2>mel<span>.dev</span></h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
        </div>
        <a href="#contact" className="nav-btn">Let's Talk ↗</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-text">
            <div className="availability">
              <span className="online"></span>
              CURRENTLY LEARNING & BUILDING
            </div>

            <p className="intro">HELLO WORLD, I'M</p>
            <h1>Mel Christian<span>.</span></h1>
            <h2>IT Student <span>|</span> Future Network Engineer</h2>

            <p className="hero-description">
              Turning coffee into code, bugs into features,
              and random ideas into actual projects.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="main-btn">
                Explore My Work ↗
              </a>
              <a href="#about" className="outline-btn">
                Discover Me
              </a>
            </div>

            <div className="social-text">
              <span>💻</span> BUILDING MY FUTURE, ONE BUG AT A TIME.
            </div>
          </div>

          <div className="profile-area">
            <div className="glow-circle"></div>
            <div className="profile-card">
              <div className="card-top">
                <span>USER PROFILE</span>
                <span>● ONLINE</span>
              </div>
              <div className="profile-icon">👨‍💻</div>
              <h3>THE DEVELOPER</h3>
              <p>Mel Christian</p>
              <div className="profile-line"></div>
              <div className="profile-info">
                <span>ROLE</span>
                <strong>IT Student</strong>
                <span>SPECIALTY</span>
                <strong>Networking & Coding</strong>
                <span>STATUS</span>
                <strong className="learning">Still Learning 🚀</strong>
              </div>
              <div className="card-bottom">SYSTEM STATUS: OPERATIONAL</div>
            </div>
            <div className="floating-tag tag-one">⚡ Creative Mind</div>
            <div className="floating-tag tag-two">404: Sleep Not Found</div>
          </div>
        </section>

        <div className="ticker">
          <div>
            CODE • CREATE • CONNECT • DEBUG • REPEAT •
            CODE • CREATE • CONNECT • DEBUG • REPEAT •
          </div>
        </div>

        <section className="section" id="about">
          <p className="section-label">01 / GET TO KNOW ME</p>
          <h2>Not just another <span>IT student.</span></h2>
          <p className="about-description">
            I'm an Information Technology student passionate about
            technology, networking, and programming. I enjoy learning
            new things and turning ideas into projects.
          </p>

          <div className="about-grid">
            <div className="info-card">
              <span>🏸</span>
              <h3>Badminton</h3>
              <p>Smashing shuttlecocks, not deadlines.</p>
            </div>
            <div className="info-card">
              <span>🎮</span>
              <h3>Gaming</h3>
              <p>Just one more match. Definitely.</p>
            </div>
            <div className="info-card">
              <span>💻</span>
              <h3>Technology</h3>
              <p>Curious about everything tech-related.</p>
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <p className="section-label">02 / MY ARSENAL</p>
          <h2>Things I'm <span>learning.</span></h2>

          <div className="skills-grid">
            {[
              ["🌐", "HTML & CSS", "Web Development"],
              ["☕", "Java", "Programming"],
              ["🐍", "Python", "Programming"],
              ["🔌", "Networking", "Cisco / Packet Tracer"],
              ["🐙", "Git & GitHub", "Version Control"],
              ["⚡", "Problem Solving", "Still figuring it out"]
            ].map(([icon, name, category]) => (
              <div className="skill-card" key={name}>
                <span>{icon}</span>
                <div>
                  <h3>{name}</h3>
                  <p>{category}</p>
                </div>
                <span className="arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <p className="section-label">03 / MY CREATIONS</p>
          <h2>Stuff I've <span>worked on.</span></h2>

          <div className="projects-grid">
            <div className="project-card">
              <div className="project-icon">☕</div>
              <p className="project-type">WEB DEVELOPMENT</p>
              <h3>Coffee Shop Website</h3>
              <p>A digital home for coffee lovers and caffeine addicts.</p>
              <div className="project-footer">HTML · CSS · JavaScript</div>
            </div>

            <div className="project-card">
              <div className="project-icon">👤</div>
              <p className="project-type">JAVA APPLICATION</p>
              <h3>Profile Management</h3>
              <p>A simple desktop application for user profiles.</p>
              <div className="project-footer">Java · Swing</div>
            </div>

            <div className="project-card">
              <div className="project-icon">🌐</div>
              <p className="project-type">NETWORKING</p>
              <h3>Network Simulations</h3>
              <p>Building and troubleshooting network topologies.</p>
              <div className="project-footer">Cisco · Packet Tracer</div>
            </div>
          </div>
        </section>

        <section className="surprise-section">
          <p className="section-label">A LITTLE EXPERIMENT</p>
          <h2>Feeling curious?</h2>
          <p>There's absolutely nothing suspicious here. 👀</p>
          <button onClick={() => setSurprise(!surprise)}>
            {surprise ? "Close Surprise" : "DO NOT CLICK THIS"}
          </button>
          {surprise && (
            <div className="surprise-message">
              😂 Congratulations! You just wasted 3 seconds.
              <br />
              Achievement unlocked: Professional Button Clicker.
            </div>
          )}
        </section>

        <section className="contact-section" id="contact">
          <p className="section-label">04 / GET IN TOUCH</p>
          <h2>Let's make something <span>awesome.</span></h2>
          <p>Have an idea? Let's turn it into something real.</p>
          <a href="mailto:your@email.com" className="main-btn">
            Say Hello ↗
          </a>
        </section>
      </main>

      <footer>
        <h3>mel<span>.dev</span></h3>
        <p>Designed by Mel. Debugged by nobody. 😂</p>
        <p>© 2026 All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
