'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Terminal,
  Zap,
  Globe,
  Cpu,
  ExternalLink,
  ArrowRight,
  Star,
  Coffee,
  Code2,
  Bot,
  X,
} from 'lucide-react';
import './globals.css';

/* ═══════════════════════════════════════
   PARTICLES CANVAS
═══════════════════════════════════════ */
function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.2 + 0.3,
      o: Math.random() * 0.35 + 0.04,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(250,250,250,${p.o})`;
        ctx.fill();
      });
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 110) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(250,250,250,${0.025 * (1 - d / 110)})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animId); };
  }, []);

  return <canvas ref={canvasRef} className="particles-canvas" />;
}

/* ═══════════════════════════════════════
   CURSOR
═══════════════════════════════════════ */
function CustomCursor() {
  const curRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => { pos.current = { x: e.clientX, y: e.clientY }; };
    const loop = () => {
      if (dotRef.current) { dotRef.current.style.left = pos.current.x + 'px'; dotRef.current.style.top = pos.current.y + 'px'; }
      raf.current = requestAnimationFrame(loop);
    };
    document.addEventListener('mousemove', onMove);
    raf.current = requestAnimationFrame(loop);
    return () => { document.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf.current); };
  }, []);

  return (
    <>
      <div ref={curRef} className="cursor" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}

/* ═══════════════════════════════════════
   INTERSECTION REVEAL
═══════════════════════════════════════ */
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.unobserve(el); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible: v };
}

/* ═══════════════════════════════════════
   SECTION LABEL
═══════════════════════════════════════ */
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label">
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════
   NAVBAR
═══════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);
  const links = ['About', 'Skills', 'Projects', 'Timeline', 'Contact'];
  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 1.5, ease: [0.19, 1, 0.22, 1] }}
      style={{ background: scrolled ? 'rgba(10,10,10,0.88)' : 'transparent', backdropFilter: scrolled ? 'blur(12px)' : 'none' }}
    >
      <span className="navbar-logo">SS_</span>
      <ul className="navbar-links">
        {links.map(l => (
          <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
        ))}
      </ul>
    </motion.nav>
  );
}

/* ═══════════════════════════════════════
   HERO
═══════════════════════════════════════ */
function Hero() {
  const { ref: r1, visible: v1 } = useReveal();
  const { ref: r2, visible: v2 } = useReveal();
  const { ref: r3, visible: v3 } = useReveal();
  const { ref: r4, visible: v4 } = useReveal();

  return (
    <section className="hero" id="hero">
      <div className="container" style={{ maxWidth: 1100, margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 1 }}>
        {/* Eyebrow */}
        <div ref={r1} className={`hero-eyebrow reveal ${v1 ? 'visible' : ''}`}>
          <span className="hero-eyebrow-dot" />
          <Terminal size={12} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.2em' }}>
            AVAILABLE FOR WORK
          </span>
        </div>

        {/* Name */}
        <h1 className="hero-name" aria-label="Silicon Samsara">
          <motion.span
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
            style={{ display: 'block', lineHeight: 0.88 }}
          >
            Silicon
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.38, ease: [0.19, 1, 0.22, 1] }}
            style={{ display: 'block', lineHeight: 0.88 }}
          >
            <GlitchText text="Samsara" />
          </motion.span>
        </h1>

        {/* Tagline */}
        <div ref={r2} className={`reveal ${v2 ? 'visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
          <p className="hero-tagline">
            <span>Full-stack developer</span> building AI agents, automation products, and web experiences
            that actually work. Turning curiosity into{' '}
            <span>side income</span>.
          </p>
        </div>

        {/* CTA */}
        <div ref={r3} className={`hero-cta-row reveal ${v3 ? 'visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
          <motion.a
            href="#projects"
            className="btn-primary"
            whileHover={{ y: -3, boxShadow: '0 12px 40px rgba(255,255,255,0.12)' }}
            whileTap={{ scale: 0.97 }}
          >
            View Projects
            <ArrowRight size={15} />
          </motion.a>
          <motion.a
            href="#contact"
            className="btn-ghost"
            whileHover={{ borderColor: '#fafafa' }}
            whileTap={{ scale: 0.97 }}
          >
            Get In Touch
          </motion.a>
        </div>

        {/* Tech badge row */}
        <div ref={r4} className={`hero-tech-badges reveal ${v4 ? 'visible' : ''}`} style={{ transitionDelay: '0.3s', marginTop: '3.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {[
            { icon: <Code2 size={13} />, label: 'Django' },
            { icon: <Zap size={13} />, label: 'React' },
            { icon: <Globe size={13} />, label: 'Next.js' },
            { icon: <Cpu size={13} />, label: 'AI Agents' },
            { icon: <Bot size={13} />, label: 'Python' },
          ].map(badge => (
            <div key={badge.label} className="tech-badge">
              {badge.icon}
              <span>{badge.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.25em' }}>SCROLL</span>
        <motion.div
          className="scroll-line"
          animate={{ scaleY: [0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   GLITCH TEXT
═══════════════════════════════════════ */
function GlitchText({ text }: { text: string }) {
  return (
    <span className="glitch" data-text={text}>
      {text}
    </span>
  );
}

/* ═══════════════════════════════════════
   ABOUT
═══════════════════════════════════════ */
const STATS = [
  { number: '3+', label: 'Years coding', icon: <Coffee size={14} /> },
  { number: '10+', label: 'Projects shipped', icon: <Star size={14} /> },
  { number: '5+', label: 'AI agents built', icon: <Bot size={14} /> },
  { number: '∞', label: 'Cups of coffee', icon: <Terminal size={14} /> },
];

function About() {
  const { ref: tRef, visible: tV } = useReveal();
  const { ref: lRef, visible: lV } = useReveal();
  const { ref: rRef, visible: rV } = useReveal();

  return (
    <section className="about" id="about">
      <div className="container">
        <div ref={tRef} className={`reveal ${tV ? 'visible' : ''}`}>
          <SectionLabel>About me</SectionLabel>
        </div>

        <div className="about-grid">
          <div ref={lRef} className={`reveal ${lV ? 'visible' : ''}`} style={{ transitionDelay: '0.15s' }}>
            <div className="about-text">
              <p>
                I'm a <strong>full-stack developer</strong> who builds at the intersection of solid engineering
                and AI-powered products. My stack: <strong>Django</strong>, <strong>React</strong>,{' '}
                <strong>Next.js</strong>, and <strong>PostgreSQL</strong>.
              </p>
              <p>
                Currently obsessed with <strong>AI agents</strong> — autonomous programs that browse,
                decide, and act. I spend my spare time building products that generate income while I sleep,
                because trading time for money is a trap I refuse to fall into.
              </p>
              <p>
                When I'm not shipping code, I'm probably debugging something that shouldn't need debugging,
                or wondering why the universe decided Python 2 still runs in production somewhere.
              </p>
            </div>
          </div>

          <div ref={rRef} className={`reveal ${rV ? 'visible' : ''}`} style={{ transitionDelay: '0.25s' }}>
            <div className="about-stats stagger-children">
              {STATS.map(s => (
                <div key={s.label} className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--muted)' }}>
                    {s.icon}
                    <span className="stat-label">{s.label}</span>
                  </div>
                  <div className="stat-number">{s.number}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   SKILLS
═══════════════════════════════════════ */
const SKILLS_DATA = [
  {
    group: 'Backend',
    icon: <Terminal size={14} />,
    items: [
      { name: 'Python / Django', level: 92, text: 'Expert' },
      { name: 'REST Framework', level: 87, text: 'Advanced' },
      { name: 'PostgreSQL', level: 83, text: 'Advanced' },
    ],
  },
  {
    group: 'Frontend',
    icon: <Zap size={14} />,
    items: [
      { name: 'React / Next.js', level: 86, text: 'Advanced' },
      { name: 'TypeScript', level: 76, text: 'Proficient' },
      { name: 'Framer Motion', level: 80, text: 'Advanced' },
    ],
  },
  {
    group: 'AI & Agents',
    icon: <Bot size={14} />,
    items: [
      { name: 'LLM Integration', level: 82, text: 'Advanced' },
      { name: 'Browser Automation', level: 93, text: 'Expert' },
      { name: 'Agent Workflows', level: 78, text: 'Proficient' },
    ],
  },
  {
    group: 'DevOps',
    icon: <Cpu size={14} />,
    items: [
      { name: 'Git / GitHub', level: 90, text: 'Expert' },
      { name: 'Linux / SSH', level: 82, text: 'Advanced' },
      { name: 'CI/CD', level: 70, text: 'Comfortable' },
    ],
  },
];

function SkillBar({ name, level, text, delay }: { name: string; level: number; text: string; delay: number }) {
  const { ref, visible } = useReveal(0.4);
  return (
    <div ref={ref} className={`skill-item reveal ${visible ? 'visible' : ''}`} style={{ transitionDelay: `${delay}s` }}>
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-level-text">{text}</span>
      </div>
      <div className="skill-bar-track">
        <motion.div
          className="skill-bar-fill"
          initial={{ width: 0 }}
          animate={{ width: visible ? `${level}%` : 0 }}
          transition={{ duration: 1.2, delay, ease: [0.19, 1, 0.22, 1] }}
        />
      </div>
    </div>
  );
}

function Skills() {
  const { ref, visible } = useReveal();
  return (
    <section className="skills" id="skills">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <SectionLabel>What I work with</SectionLabel>
          <h2 className="section-title">Skills &<br /><span className="outline">Expertise</span></h2>
        </div>

        <div className="skills-grid">
          {SKILLS_DATA.map((group, gi) => (
            <div key={group.group} className="skill-group">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--muted)' }}>
                {group.icon}
                <p className="skill-group-title">{group.group}</p>
              </div>
              {group.items.map((s, si) => (
                <SkillBar key={s.name} {...s} delay={(gi * 3 + si) * 0.07} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   PROJECTS
═══════════════════════════════════════ */
const PROJECTS = [
  {
    number: '01',
    name: 'AI Browser Agent',
    desc: 'Autonomous web agent — browses, completes tasks, reports back. Built with CDP, browser-harness, and local LLMs. Turns repetitive web workflows into automated pipelines.',
    tags: ['Python', 'CDP', 'LLM', 'Browser'],
    github: 'https://github.com/SiliconSamsara',
    live: 'https://github.com/browser-use/browser-harness',
  },
  {
    number: '02',
    name: 'Django REST API Platform',
    desc: 'Production-grade API with auth, rate limiting, Celery tasks, and PostgreSQL. Full test coverage, OpenAPI docs, and deployed to production.',
    tags: ['Django', 'REST', 'PostgreSQL', 'Celery'],
    github: 'https://github.com/SiliconSamsara',
    live: null,
  },
  {
    number: '03',
    name: 'This Portfolio',
    desc: 'Minimal monochrome design system with glitch typography, particle canvas, scroll animations, and Framer Motion. Built to make recruiters stop scrolling.',
    tags: ['Next.js', 'Framer Motion', 'TypeScript'],
    github: 'https://github.com/SiliconSamsara/SiliconSamsara',
    live: null,
  },
  {
    number: '04',
    name: 'AI Content Pipeline',
    desc: 'Automated content generation — fetches, runs through LLMs, formats, delivers via webhook or email. Zero human effort after setup.',
    tags: ['Python', 'LLM API', 'Automation'],
    github: 'https://github.com/SiliconSamsara',
    live: null,
  },
];

function ProjectCard({ project, delay }: { project: typeof PROJECTS[0]; delay: number }) {
  const { ref, visible } = useReveal(0.15);

  return (
    <motion.div
      ref={ref}
      className="project-card"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : 40 }}
      transition={{ duration: 0.7, delay, ease: [0.19, 1, 0.22, 1] }}
    >
      <div className="project-header">
        <span className="project-number">{project.number}</span>
        <div className="project-links">
          <a href="https://github.com/SiliconSamsara" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--muted)', transition: 'color 0.3s' }}>
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="External">
                <ExternalLink size={17} className="project-link-icon" />
              </a>
            )}
        </div>
      </div>
      <h3 className="project-name">{project.name}</h3>
      <p className="project-desc">{project.desc}</p>
      <div className="project-tags">
        {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
      </div>
    </motion.div>
  );
}

function Projects() {
  const { ref, visible } = useReveal();
  return (
    <section className="projects" id="projects">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <SectionLabel>Selected work</SectionLabel>
          <h2 className="section-title">Projects</h2>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => <ProjectCard key={p.number} project={p} delay={i * 0.12} />)}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   TIMELINE
═══════════════════════════════════════ */
const TIMELINE = [
  {
    date: '2024 — Present',
    role: 'AI Agents & Side Products',
    company: 'Self-employed',
    desc: 'Focused on building and monetizing AI-powered agents. browser-harness, local LLMs, agentic workflows. Side income that scales beyond my own hours.',
  },
  {
    date: '2023 — 2024',
    role: 'Full-Stack Developer',
    company: 'Freelance',
    desc: 'Django REST APIs, React frontends, Next.js apps for clients. Deep expertise in PostgreSQL, auth systems, and production deployment.',
  },
  {
    date: '2022 — 2023',
    role: 'Learning & Building',
    company: 'Self-education',
    desc: 'Python → Django → React → Next.js. Shipped dozens of small projects. Learned what works, what breaks, and why my code worked on the first try (it never does).',
  },
];

function TimelineItem({ item, delay }: { item: typeof TIMELINE[0]; delay: number }) {
  const { ref, visible } = useReveal(0.3);
  return (
    <motion.div
      ref={ref}
      className="timeline-item"
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : -30 }}
      transition={{ duration: 0.7, delay, ease: [0.19, 1, 0.22, 1] }}
    >
      <div className="timeline-date">{item.date}</div>
      <div className="timeline-role">{item.role}</div>
      <div className="timeline-company">{item.company}</div>
      <p className="timeline-desc">{item.desc}</p>
    </motion.div>
  );
}

function TimelineSection() {
  const { ref, visible } = useReveal();
  return (
    <section className="timeline-section" id="timeline">
      <div className="container">
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <SectionLabel>The journey</SectionLabel>
          <h2 className="section-title">Timeline</h2>
        </div>
        <div className="timeline">
          {TIMELINE.map((t, i) => <TimelineItem key={i} item={t} delay={i * 0.15} />)}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   CONTACT
═══════════════════════════════════════ */
function Contact() {
  const { ref, visible } = useReveal();
  const { ref: hRef, visible: hV } = useReveal();

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div ref={ref} className={`contact-inner reveal ${visible ? 'visible' : ''}`}>
          <div ref={hRef} className={`reveal ${hV ? 'visible' : ''}`}>
            <SectionLabel>Let's talk</SectionLabel>
          </div>
          <motion.h2
            className="contact-heading"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: hV ? 1 : 0, y: hV ? 0 : 50 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.19, 1, 0.22, 1] }}
          >
            Got a project?<br />
            <span className="outline">Let's build it.</span>
          </motion.h2>

          <motion.a
            href="mailto:silicon.samsara@proton.me"
            className="contact-email-link"
            initial={{ opacity: 0 }}
            animate={{ opacity: hV ? 1 : 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ gap: '1.5rem' }}
          >
            silicon.samsara@proton.me
            <ArrowRight size={18} />
          </motion.a>

          <motion.div
            className="contact-grid"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: hV ? 1 : 0, y: hV ? 0 : 30 }}
            transition={{ duration: 0.7, delay: 0.45, ease: [0.19, 1, 0.22, 1] }}
          >
            {[
              { label: 'GitHub', value: '@SiliconSamsara', href: 'https://github.com/SiliconSamsara' },
              { label: 'Twitter / X', value: '@silicon_samsara', href: 'https://twitter.com/silicon_samsara' },
              { label: 'Location', value: 'Earth 🌍', href: null },
            ].map(c => (
              <div key={c.label} className="contact-card">
                <p className="contact-card-label">{c.label}</p>
                {c.href ? (
                  <a href={c.href} target="_blank" rel="noopener noreferrer" className="contact-card-link">
                    {c.value}
                    <ExternalLink size={11} />
                  </a>
                ) : (
                  <p className="contact-card-value">{c.value}</p>
                )}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════
   FOOTER
═══════════════════════════════════════ */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-left">
          &copy; {new Date().getFullYear()} SiliconSamsara — Built with Next.js & Framer Motion
        </span>
        <div className="footer-right">
          <a href="https://github.com/SiliconSamsara" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" style={{ color: 'var(--muted)', transition: 'color 0.3s' }}>
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
          <a href="https://twitter.com/silicon_samsara" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <X size={17} style={{ color: 'var(--muted)', transition: 'color 0.3s' }} />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════
   MAIN
═══════════════════════════════════════ */
export default function Home() {
  return (
    <main>
      <Particles />
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <div className="section-divider" />
      <Skills />
      <div className="section-divider" />
      <Projects />
      <div className="section-divider" />
      <TimelineSection />
      <div className="section-divider" />
      <Contact />
      <Footer />
    </main>
  );
}
