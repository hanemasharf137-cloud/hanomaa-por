import React, { useEffect, useState } from "react";
import {
  Menu, X, Instagram, Facebook, Github, Mail, MessageCircle,
  ArrowUpRight, Code2, Sparkles, GraduationCap, ExternalLink
} from "lucide-react";

const links = {
  instagram: "https://www.instagram.com/hanem_asharf_10/",
  facebook: "https://www.facebook.com/share/1EW65tr1s9/",
  github: "https://github.com/hanemasharf137-cloud",
  whatsapp: "https://wa.me/201017933684",
  email: "mailto:hanemasharf137@gmail.com"
};

const skills = ["HTML5", "CSS3", "JavaScript", "React", "Bootstrap", "C++", "Python", "Database Fundamentals", "Responsive Design"];

const projects = [
  {
    title: "Luxury Bags Website",
    category: "Web Design · React",
    description: "A stylish website concept for presenting a luxury bag collection.",
    tech: "React · CSS"
  },
  {
    title: "Student Results Management",
    category: "JavaScript · Application",
    description: "A student results interface for organizing grades and presenting summaries.",
    tech: "HTML · CSS · JavaScript"
  },
  {
    title: "Café Website",
    category: "Web Design",
    description: "A welcoming café website concept with sections for menu and information.",
    tech: "HTML · CSS · JavaScript"
  }
];

function SocialLink({ href, label, children }) {
  return <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>{children}</a>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
          entry.target.classList.add("visible");
        }
      });
    }, { threshold: 0.22 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const nav = ["home", "about", "skills", "projects", "gallery", "social-media", "contact"];

  return (
    <div className={dark ? "site dark" : "site light"}>
      <div className="starfield" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">H</span><span>Hanomaa<span className="heart">♡</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          {nav.map((item) => <a key={item} className={active === item ? "active" : ""} href={`#${item}`} onClick={() => setMenuOpen(false)}>{item.replace("-", " ")}</a>)}
        </nav>
        <button className="theme-toggle" onClick={() => setDark(!dark)} aria-label="Toggle color theme"><span>{dark ? "☾" : "☀"}</span></button>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-copy reveal">
            <p className="eyebrow"><Sparkles size={15} /> WELCOME TO MY WORLD</p>
            <p className="hello">Hello, I'm</p>
            <h1>Hanomaa<span className="cyan">.</span></h1>
            <h2>Eng. Hanem Asharf</h2>
            <p className="tagline">Creative Mind, Future Developer,<br />Always Learning.</p>
            <p className="intro">I love turning creative ideas into meaningful digital experiences through web design and technology.</p>
            <a className="primary-btn" href="#projects">View My Work <ArrowUpRight size={17} /></a>
            <div className="hero-socials">
              <SocialLink href={links.instagram} label="Instagram"><Instagram /></SocialLink>
              <SocialLink href={links.facebook} label="Facebook"><Facebook /></SocialLink>
              <SocialLink href={links.github} label="GitHub"><Github /></SocialLink>
              <SocialLink href={links.whatsapp} label="WhatsApp"><MessageCircle /></SocialLink>
              <SocialLink href={links.email} label="Email"><Mail /></SocialLink>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="portrait-glow" />
            <div className="portrait-frame">
              <img src="/images/hanomaa.jpg" alt="Hanem Asharf" />
            </div>
            <div className="float-tag tag-code"><Code2 size={16} /> Creative coding</div>
            <div className="float-tag tag-star">✦ Always learning</div>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll Down</a>
        </section>

        <section id="about" className="section content-section reveal">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2 className="section-title">A little about <span>me</span></h2>
          <div className="about-grid">
            <div className="about-card glass">
              <p>I'm <strong>Hanem Asharf Salah</strong>, a Business Information Systems student with a passion for technology, creativity, and innovation.</p>
              <p>I'm curious, ambitious, and enjoy learning new things, designing websites, exploring Artificial Intelligence, and turning ideas into reality.</p>
              <p>I believe every new skill is a step toward a bigger dream. I'm always motivated to grow, improve, and create something meaningful.</p>
            </div>
            <div className="facts">
              <div className="fact"><GraduationCap /><span>Education</span><strong>Delta Higher Institute for Computer Systems, Mansoura</strong></div>
              <div className="fact"><Code2 /><span>Major</span><strong>Business Information Systems</strong></div>
              <div className="fact"><Sparkles /><span>Interests</span><strong>Website Design & Artificial Intelligence</strong></div>
            </div>
          </div>
        </section>

        <section id="skills" className="section content-section reveal">
          <p className="eyebrow">02 / WHAT I WORK WITH</p>
          <h2 className="section-title">My <span>Skills</span></h2>
          <p className="section-lead">Tools and technologies I'm learning and practicing as I grow as a developer.</p>
          <div className="skill-grid">{skills.map((skill, i) => <div className="skill-card glass" key={skill}><span className="skill-number">0{i + 1}</span><strong>{skill}</strong><span className="skill-dot" /></div>)}</div>
        </section>

        <section id="projects" className="section content-section reveal">
          <p className="eyebrow">03 / SELECTED WORK</p>
          <h2 className="section-title">My <span>Projects</span></h2>
          <p className="section-lead">A few projects and learning experiences from my development journey.</p>
          <div className="project-grid">{projects.map((project, i) => <article className="project-card glass" key={project.title}><div className="project-top"><span>PROJECT 0{i + 1}</span><ExternalLink size={18} /></div><div className="project-art"><Code2 size={42} /></div><p className="project-category">{project.category}</p><h3>{project.title}</h3><p>{project.description}</p><span className="tech">{project.tech}</span></article>)}</div>
        </section>

        <section id="gallery" className="section content-section reveal">
          <p className="eyebrow">04 / MOMENTS & MILESTONES</p>
          <h2 className="section-title">My <span>Gallery</span></h2>
          <p className="section-lead">A space for personal photos, university memories, certificates, and achievements.</p>
          <div className="gallery-placeholder glass"><Sparkles size={28} /><strong>Your gallery is ready for your photos.</strong><span>Add the pictures and certificates you want to share here.</span></div>
        </section>

        <section id="social-media" className="section content-section reveal">
          <p className="eyebrow">05 / FIND ME ONLINE</p>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <div className="social-grid">
            <a className="social-card glass" href={links.instagram} target="_blank" rel="noreferrer"><Instagram /><span>Instagram</span><ArrowUpRight /></a>
            <a className="social-card glass" href={links.facebook} target="_blank" rel="noreferrer"><Facebook /><span>Facebook</span><ArrowUpRight /></a>
            <a className="social-card glass" href={links.github} target="_blank" rel="noreferrer"><Github /><span>GitHub</span><ArrowUpRight /></a>
            <a className="social-card glass" href={links.whatsapp} target="_blank" rel="noreferrer"><MessageCircle /><span>WhatsApp</span><ArrowUpRight /></a>
            <a className="social-card glass" href={links.email}><Mail /><span>Email</span><ArrowUpRight /></a>
          </div>
        </section>

        <section id="contact" className="section content-section contact-section reveal">
          <p className="eyebrow">06 / GET IN TOUCH</p>
          <h2 className="section-title">Have an idea? <span>Let's talk.</span></h2>
          <p className="section-lead">I'm always happy to connect, exchange ideas, and explore creative opportunities.</p>
          <a className="primary-btn" href={links.email}>Send me an email <ArrowUpRight size={17} /></a>
        </section>
      </main>
      <footer><span>© {new Date().getFullYear()} Hanomaa</span><span>Creative Mind, Future Developer, Always Learning. ♡</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}