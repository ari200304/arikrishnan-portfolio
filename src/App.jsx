import React, { useEffect, useState } from "react";

const projects = [
  {
    number: "01",
    name: "Personal Portfolio",
    type: "Responsive website · HTML, CSS, JavaScript, React",
    description: "A responsive site that introduces me, highlights my skills, and makes it easy to get in touch.",
    image: "./images/project-portfolio.svg",
    tag: "Web development",
  },
  {
    number: "02",
    name: "Analytics Dashboard",
    type: "UI concept · Bootstrap, JavaScript",
    description: "A sample dashboard concept with clear data cards, charts, and responsive navigation.",
    image: "./images/project-dashboard.svg",
    tag: "Concept preview",
  },
  {
    number: "03",
    name: "Student Records App",
    type: "App concept · Java, SQL",
    description: "A practice-app concept for adding, searching, and managing student records.",
    image: "./images/project-records.svg",
    tag: "Concept preview",
  },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      className={diagonal ? "arrow-icon arrow-diagonal" : "arrow-icon"}
    >
      <path d="M2.5 8h10M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Header({ theme, onToggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Arikrishnan, home" onClick={closeMenu}>
        <span className="wordmark-mark">a<span></span></span>
        <span className="wordmark-name">rikrishnan</span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
      </button>
      <nav
        className={`navigation${menuOpen ? " navigation-open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        <a href="#home" aria-current={activeSection === "home" ? "location" : undefined} onClick={closeMenu}>Home</a>
        <a href="#work" aria-current={activeSection === "work" ? "location" : undefined} onClick={closeMenu}>Projects</a>
        <a href="#about" aria-current={activeSection === "about" ? "location" : undefined} onClick={closeMenu}>About</a>
        <a href="#contact" aria-current={activeSection === "contact" ? "location" : undefined} onClick={closeMenu}>Contact</a>
        <button
          className="theme-toggle"
          type="button"
          onClick={() => {
            onToggleTheme();
            closeMenu();
          }}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          <svg className="theme-icon" aria-hidden="true" viewBox="0 0 24 24">
            {theme === "dark" ? (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </>
            ) : (
              <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
            )}
          </svg>
        </button>
        <a className="nav-availability" href="mailto:arit1403@gmail.com" onClick={closeMenu}>
          <span className="availability-dot" /> Available for work
        </a>
      </nav>
    </header>
  );
}

function HeroArtwork() {
  return (
    <div className="hero-art" aria-label="Abstract three-dimensional design artwork" role="img">
      <div className="art-glow" />
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-shadow" />
      <div className="art-sculpture">
        <div className="portrait-card-back" />
        <div className="sculpture-face">
          <img className="portrait-image" src="./images/alex-portrait.jpeg" alt="" />
          <div className="portrait-caption">
            <span>ARIKRISHNAN</span>
            <span>FRONTEND DEVELOPER</span>
          </div>
        </div>
      </div>
      <div className="art-sphere" />
      <div className="art-caption">
        <span>FIG. 01</span>
        <span>FORM IN MOTION</span>
      </div>
      <div className="art-index">01 <span>/</span> 03</div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <a className="project-card reveal" href="#contact" aria-label={`Contact Arikrishnan about ${project.name}`}>
      <div className="project-art">
        <img className="project-art-image" src={project.image} alt={`${project.name} interface preview`} />
        <span className="project-tag">{project.tag}</span>
        <span className="project-number">{project.number}</span>
      </div>
      <div className="project-meta">
        <div>
          <p className="project-type">{project.type}</p>
          <h3>{project.name}</h3>
          <p className="project-description">{project.description}</p>
        </div>
        <span className="project-link" aria-hidden="true"><ArrowIcon diagonal /></span>
      </div>
    </a>
  );
}

function ContactSection() {
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    window.location.href = `mailto:arit1403@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section className="contact-section section-wrap" id="contact">
      <div className="contact-card reveal">
        <div className="contact-orb" aria-hidden="true" />
        <div className="contact-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Let’s connect</p>
          <h2>Have a project?<br /><span>Let’s talk.</span></h2>
          <p className="contact-intro">
            Share a little about what you’re working on. I’ll get back to you by email.
          </p>
          <a className="contact-email" href="mailto:arit1403@gmail.com">
            <span>Email me directly</span>
            <strong>arit1403@gmail.com</strong>
            <ArrowIcon diagonal />
          </a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required />
          <label htmlFor="contact-email">Email address</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="3" maxLength="1200" required />
          <button className="button button-light" type="submit">
            Send message <ArrowIcon />
          </button>
        </form>
        <div className="contact-sparkle sparkle-one" aria-hidden="true">✳</div>
        <div className="contact-sparkle sparkle-two" aria-hidden="true">✳</div>
      </div>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState(() => window.localStorage.getItem("portfolio-theme") || "dark");
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", theme === "dark" ? "#0b0e11" : "#f4f3ee");
    }
  }, [theme]);

  useEffect(() => {
    const items = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header
        theme={theme}
        activeSection={activeSection}
        onToggleTheme={() => setTheme((current) => current === "dark" ? "light" : "dark")}
      />
      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Frontend developer</p>
            <h1>
              I build digital
              <br />
              experiences with
              <br />
              <span className="headline-accent">purpose.</span>
            </h1>
            <p className="hero-description">
              I create responsive, user-friendly websites with HTML, CSS,
              JavaScript, and React — bringing ideas to life on the web.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my work <ArrowIcon />
              </a>
              <a className="text-link" href="#about">A bit about me <span>↓</span></a>
            </div>
            <div className="hero-footnote">
              <span>FRONTEND DEVELOPER</span>
              <span className="footnote-divider" />
              <span>OPEN TO OPPORTUNITIES</span>
            </div>
          </div>
          <HeroArtwork />
          <a className="scroll-cue" href="#work" aria-label="Scroll to selected work">
            <span className="scroll-cue-line" /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-heading reveal">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Selected projects</p>
              <h2>Projects <span>& concepts</span></h2>
            </div>
            <p className="section-intro">A real portfolio build and two concept previews inspired by my tech stack.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.number} project={project} />)}
          </div>
          <p className="work-note reveal">MORE GOOD THINGS IN THE WORKS <span>✳</span></p>
        </section>

        <section className="about-section section-wrap" id="about">
          <div className="about-aside reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> The developer behind the pixels</p>
            <div className="about-stamp" aria-hidden="true">
              <span>CODE WITH</span>
              <strong>&lt;/&gt;</strong>
              <span>CARE</span>
            </div>
          </div>
          <div className="about-copy reveal">
            <h2>Building for the web.<br /><span>Learning by making.</span></h2>
            <p>
              I’m Arikrishnan, a frontend developer interested in crafting
              responsive websites and intuitive web experiences. I enjoy
              turning ideas into accessible, polished interfaces and learning
              the tools behind them.
            </p>
            <p>
              My toolkit spans frontend development, Java programming, and
              databases. I value clean layouts, thoughtful details, and code
              that stays easy to understand.
            </p>
            <div className="capabilities">
              <span>HTML</span>
              <span>CSS</span>
              <span>Bootstrap</span>
              <span>JavaScript</span>
              <span>React.js</span>
              <span>Java</span>
              <span>SQL</span>
              <span>GitHub</span>
            </div>
          </div>
        </section>

        <ContactSection />
      </main>
      <footer className="site-footer section-wrap">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">A<span>.</span></span>
          <span className="wordmark-name">Arikrishnan</span>
        </a>
        <p>Frontend developer. Always learning, always building.</p>
        <div className="footer-links">
          <a href="mailto:arit1403@gmail.com">Email</a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowIcon diagonal /></a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} ARIKRISHNAN</span>
      </footer>
    </>
  );
}

export default App;
