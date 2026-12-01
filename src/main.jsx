import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2, Sparkles, Layers3, GraduationCap, MapPin, ExternalLink, BriefcaseBusiness, Award, CheckCircle2 } from 'lucide-react';
import './styles.css';

const navItems = ['Home', 'About', 'Skills', 'Projects', 'Journey', 'Contact'];
const githubProfile = 'https://github.com/Archana3261';
const githubRepositories = 'https://github.com/Archana3261?tab=repositories';
const linkedinProfile = 'https://www.linkedin.com/in/gopanaboinaarchana';
const emailAddress = 'gopanaboinaarchana17@gmail.com';
const projects = [
  { number: '01', title: 'Student Management System', category: 'FULL STACK DEVELOPMENT', description: 'A CRUD-based student management application with a clean dashboard, student records, status filters and summary insights.', stack: ['FastAPI', 'SQLite', 'Jinja2', 'Python'], tone: 'gold' },
  { number: '02', title: 'Soil Fertility Prediction', category: 'MACHINE LEARNING', description: 'A machine learning application that classifies soil fertility as Low, Medium or High from key soil parameters to support informed farming decisions.', stack: ['Python', 'Flask', 'Pandas', 'Scikit-learn'], tone: 'olive' },
  { number: '03', title: 'Maritime Surveillance', category: 'DEEP LEARNING · COMPUTER VISION', description: 'A multi-source surveillance workflow combining SAR, optical imagery and AIS data to identify confirmed, dark and ghost vessels.', stack: ['Deep Learning', 'YOLOv11', 'SAR', 'Python'], tone: 'rust' },
  { number: '04', title: 'AI Resume Analyzer', category: 'NLP · WEB APPLICATION', description: 'A resume analysis tool that extracts content from PDF files, evaluates relevant skills and highlights missing keywords for improvement.', stack: ['Flask', 'NLP', 'spaCy', 'PyPDF2'], tone: 'plum' }
];
const skills = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'SQL', 'HTML5', 'CSS3'] },
  { title: 'Backend & APIs', items: ['FastAPI', 'Flask', 'REST APIs', 'SQLAlchemy'] },
  { title: 'Data & AI', items: ['Pandas', 'NumPy', 'Scikit-learn', 'NLP', 'YOLOv11'] },
  { title: 'Tools & Workflow', items: ['Git', 'GitHub', 'VS Code', 'SQLite', 'MySQL'] }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const elements = document.querySelectorAll('.section-heading, .about-grid, .education-strip, .skill-card, .project-row, .timeline-item, .contact-panel, .contact-form');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => { element.classList.add('reveal'); observer.observe(element); });
    return () => observer.disconnect();
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`${data.get('message')}\n\nReply to: ${data.get('email')}`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  return <>
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}>A<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        <a className="nav-download" href="/Archana_Resume.pdf" download="Archana_Resume.pdf" onClick={closeMenu}>Download CV <ArrowDown size={14}/></a>
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> PORTFOLIO · 2026</div>
          <p className="hero-kicker">Hello, I’m Archana</p>
          <h1>Building thoughtful<br/>digital <em>experiences.</em></h1>
          <p className="hero-description">A <strong>Python Full Stack Developer</strong> and AI/ML enthusiast who enjoys turning ideas into useful, intuitive applications — one thoughtful line of code at a time.</p>
          <div className="hero-actions"><a className="button button-gold" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="button button-outline" href="/Archana_Resume.pdf" download="Archana_Resume.pdf">Download Resume <ArrowDown size={16}/></a><a className="text-link" href="#about">A little about me <ArrowDown size={15}/></a></div>
          <div className="hero-meta"><span><MapPin size={14}/> Hyderabad, India</span><span className="meta-dot"/> <span>Open to opportunities</span></div><div className="hero-socials"><a href={githubProfile} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17}/> GitHub</a><a href={linkedinProfile} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={17}/> LinkedIn</a><a href={`mailto:${emailAddress}`} aria-label="Email Archana"><Mail size={17}/> Email</a></div>
        </div>
        <div className="hero-visual">
          <div className="portrait-orbit orbit-one"/><div className="portrait-orbit orbit-two"/>
          <div className="portrait-frame">
            <img src="/profile-photo.jpg" alt="Archana's professional portrait" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling.style.display = 'grid'; }} />
            <div className="portrait-fallback"><span>A</span><small>ADD YOUR PHOTO</small></div>
          </div>
          <div className="portrait-note"><span className="note-star">✳</span><span>Curiosity led.<br/><em>Creativity driven.</em></span></div>
          <div className="vertical-label">DEVELOPER · CREATOR · LEARNER</div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section className="about section-wrap section-space" id="about">
        <div className="section-heading"><span className="section-index">01 / ABOUT</span><h2>A little about <em>me.</em></h2></div>
        <div className="about-grid">
          <p className="about-lead">I’m a developer with a soft spot for <em>solving real problems</em> through technology.</p>
          <div className="about-detail"><p>I recently completed my B.Tech and have been building my skills across Python full stack development, APIs, databases and applied AI. I enjoy learning by building — taking an idea from a simple sketch to a working application.</p><p>My interests sit at the intersection of clean backend engineering and intelligent systems. I’m always curious about how technology can make everyday workflows a little simpler.</p><a className="inline-link" href="#contact">Let’s connect <ArrowUpRight size={15}/></a></div>
        </div>
        <div className="education-list">
          <article className="education-strip"><div className="education-icon"><GraduationCap size={22}/></div><div className="education-copy"><span className="mini-label">UNDERGRADUATE</span><h3>Bachelor of Technology</h3><p>Nalla Malla Reddy Engineering College</p></div><div className="education-score"><strong>8.52</strong><span>CGPA</span></div></article>
          <article className="education-strip"><div className="education-icon"><GraduationCap size={22}/></div><div className="education-copy"><span className="mini-label">INTERMEDIATE · MPC</span><h3>Intermediate</h3><p>Pragathi Junior College, Nalgonda</p></div><div className="education-score"><strong>91.5</strong><span>PERCENT</span></div></article>
          <article className="education-strip"><div className="education-icon"><GraduationCap size={22}/></div><div className="education-copy"><span className="mini-label">SECONDARY SCHOOL</span><h3>SSC</h3><p>Sahithi High School</p></div><div className="education-score"><strong>10</strong><span>CGPA</span></div></article>
        </div>
      </section>

      <section className="skills section-wrap section-space" id="skills">
        <div className="section-heading"><span className="section-index">02 / TOOLKIT</span><h2>Tools of my <em>trade.</em></h2><p className="heading-note">A growing toolkit for building, learning and experimenting.</p></div>
        <div className="skills-grid">{skills.map((group, i) => <article className="skill-card" key={group.title}><span className="skill-number">0{i + 1}</span><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div>
      </section>

      <section className="projects section-wrap section-space" id="projects">
        <div className="section-heading project-heading"><div><span className="section-index">03 / SELECTED WORK</span><h2>Things I’ve <em>built.</em></h2></div><p className="heading-note">A few projects that reflect my curiosity<br/>and the things I love to create.</p></div>
        <div className="project-list">{projects.map(project => <article className="project-row" key={project.number}><div className={`project-art ${project.tone}`}><span className="art-number">{project.number}</span><div className="art-symbol">{project.number === '01' ? <Layers3/> : project.number === '02' ? <Sparkles/> : project.number === '03' ? <Code2/> : <Mail/>}</div><span className="art-caption">SELECTED PROJECT</span></div><div className="project-info"><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-actions"><a href={githubRepositories} target="_blank" rel="noreferrer"><Github size={14}/> Browse GitHub repositories <ArrowUpRight size={13}/></a><span className="demo-note">Live demo link can be added when deployed</span></div></div><div className="project-arrow"><ArrowUpRight size={22}/></div></article>)}</div>
      </section>

      <section className="journey section-wrap section-space" id="journey">
        <div className="section-heading"><span className="section-index">04 / THE JOURNEY</span><h2>Always in <em>progress.</em></h2></div>
        <div className="timeline">
          <article className="timeline-item"><span className="timeline-dot"/><span className="timeline-date">NOV 2025 — MAR 2026</span><div><h3><BriefcaseBusiness size={16}/> AI/ML Engineer Intern · Shamgar Software Solutions</h3><p>Worked on AI and machine learning applications, implementing ML concepts with Python and practical problem-solving.</p></div></article><article className="timeline-item"><span className="timeline-dot"/><span className="timeline-date">AUG — OCT 2025</span><div><h3><BriefcaseBusiness size={16}/> Front End Web Development Intern · Edunet Foundation–AICTE</h3><p>Developed responsive interfaces using HTML, CSS and JavaScript, with mentor-led learning through IBM SkillsBuild.</p></div></article><article className="timeline-item"><span className="timeline-dot"/><span className="timeline-date">TRAINING</span><div><h3><Award size={16}/> Certifications & learning</h3><p>Data Analytics in Python (NPTEL) · Data Analytics, SQL and Relational Databases (IBM) · Python, HTML and Machine Learning (Udemy).</p></div></article><article className="timeline-item"><span className="timeline-dot"/><span className="timeline-date">2026</span><div><h3>Python Full Stack & Gen AI Learning</h3><p>Building practical skills in Python, SQL, frontend fundamentals, FastAPI and AI-assisted development through structured training and hands-on projects.</p></div></article>
          <article className="timeline-item"><span className="timeline-dot"/><span className="timeline-date">2022 — 2026</span><div><h3>B.Tech · Nalla Malla Reddy Engineering College</h3><p>Completed undergraduate engineering studies with a CGPA of 8.52, exploring programming, machine learning and software development.</p></div></article>
          <article className="timeline-item"><span className="timeline-dot"/><span className="timeline-date">WHAT’S NEXT</span><div><h3>Learning, building, contributing</h3><p>Looking forward to collaborating with a team, growing as a developer and creating technology that makes a meaningful difference.</p></div></article>
        </div>
      </section>

      <section className="contact section-wrap section-space" id="contact">
        <div className="contact-panel"><span className="section-index">05 / GET IN TOUCH</span><h2>Have an idea?<br/><em>Let’s make it real.</em></h2><p>I’m open to opportunities, collaborations and conversations about technology. I’d love to hear from you.</p><div className="contact-links"><a href={githubProfile} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={14}/></a><a href={linkedinProfile} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={14}/></a><a href={`mailto:${emailAddress}`}><Mail size={17}/> Email <ArrowUpRight size={14}/></a></div><p className="contact-email">{emailAddress}</p></div>
        <form className="contact-form" onSubmit={handleSubmit}><label>Your name<input name="name" placeholder="How should I call you?" required/></label><label>Email address<input name="email" type="email" placeholder="you@example.com" required/></label><label>Your message<textarea name="message" rows="4" placeholder="Tell me what’s on your mind..." required/></label><button className="button button-gold" type="submit">Send a message <ArrowUpRight size={17}/></button><span className="form-note"><CheckCircle2 size={13}/> Opens your email app with your message addressed to Archana.</span></form>
      </section>
    </main>

    <footer className="site-footer section-wrap"><a className="brand" href="#home">A<span>.</span></a><span>© {new Date().getFullYear()} Archana · Designed with intention. Built with curiosity.</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
