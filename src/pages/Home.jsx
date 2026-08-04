import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import MarqueeDivider from '../components/MarqueeDivider';
import ScrollReveal from '../components/ScrollReveal';
import AnimatedHeading from '../components/AnimatedHeading';
import { useTheme } from '../context/ThemeContext';

// ── Skills Categories & Data ─────────────────────────────────────────────
const SKILL_CATEGORIES = ['All', 'Research & UX', 'UI & Product Design', 'Systems & Data'];

const skillsList = [
  {
    id: 1,
    category: 'Research & UX',
    name: 'User Research & Usability Testing',
    detail: 'Planning and executing user interviews, usability tests, persona creation, and journey mapping to inform product decisions.',
    tools: ['User Interviews', 'Usability Testing', 'Gemini AI'],
  },
  {
    id: 2,
    category: 'Research & UX',
    name: 'User Flows & Journey Mapping',
    detail: 'Designing clear user flows, information architecture, and journey maps that reduce friction and improve accessibility.',
    tools: ['FigJam', 'IA Mapping', 'User Paths'],
  },
  {
    id: 3,
    category: 'UI & Product Design',
    name: 'Mobile App Design',
    detail: 'Designing native iOS and Android mobile applications with pixel precision, micro-interactions, and smooth gestures.',
    tools: ['iOS Guidelines', 'Material Design', 'Figma'],
  },
  {
    id: 4,
    category: 'UI & Product Design',
    name: 'Web & Responsive Design',
    detail: 'Designing adaptive, scalable web layouts and landing pages with clear visual hierarchy and modern typography.',
    tools: ['Figma', 'React', 'HTML/CSS', 'Framer'],
  },
  {
    id: 5,
    category: 'UI & Product Design',
    name: 'Wireframing & Prototyping',
    detail: 'Creating rapid low-fidelity concepts, interactive high-fidelity prototypes, and motion transitions.',
    tools: ['Figma Prototyping', 'Principle', 'Interactive Motion'],
  },
  {
    id: 6,
    category: 'Systems & Data',
    name: 'Design Systems',
    detail: 'Building tokenized component libraries with Figma variables, auto-layout, and engineering documentation.',
    tools: ['Figma Tokens', 'Variables', 'Design Specs', 'Component Libraries'],
  },
  {
    id: 7,
    category: 'Systems & Data',
    name: 'Dashboard Design',
    detail: 'Designing complex data visualisations, administrative user interfaces, and analytics tools for maximum clarity.',
    tools: ['Figma', 'Analytics Dashboards', 'UI Kits'],
  },
];

// ── Experience Data ──────────────────────────────────────────────────────
const experience = [
  {
    company: 'FOODO.AI',
    role: 'Junior UI/UX Designer',
    years: '01/2026 – 06/2026',
    location: 'London area, United Kingdom (Work from Home)',
    desc: 'Contributed to creating user-friendly digital experiences through user research, wireframing, prototyping, and usability improvements, ensuring designs align with both user needs and business goals.',
  },
  {
    company: 'TiGRID Technologies',
    role: 'UI/UX Design Intern',
    years: '09/2025 – 01/2026',
    location: 'TRIVANDRUM, TECHNOPARK',
    desc: 'Assisted in designing user-centered digital experiences by creating wireframes, prototypes, and intuitive interfaces while collaborating with teams to improve usability and user satisfaction.',
  },
  {
    company: 'µlearn Foundation',
    role: 'Junior Associate, Graphic Design',
    years: '12/2024 – 07/2025',
    location: 'TRIVANDRUM, TECHNOPARK',
    desc: 'Contributed to design projects by creating visual assets, supporting branding initiatives, and collaborating with teams to deliver user-focused and impactful design solutions.',
  },
  {
    company: 'µlearn Foundation',
    role: 'UI/UX Intrest Group Lead',
    years: '08/2024 – 11/2024',
    location: 'TRIVANDRUM, TECHNOPARK',
    desc: 'Led a community of aspiring designers by organizing learning sessions, mentoring members, facilitating design discussions, and promoting user-centered design practices through collaborative projects and activities.',
  },
  {
    company: 'µlearn Foundation',
    role: 'Intern, Graphic Design',
    years: '06/2024 – 12/2024',
    location: 'TRIVANDRUM, TECHNOPARK',
    desc: 'Created visual designs for digital and print media, assisting in branding, social media creatives, and marketing materials.',
  },
];

// ── Education Data ───────────────────────────────────────────────────────
const education = [
  {
    degree: 'Bachelor of Technology / Computer Science and Engineering',
    institution: 'St: Thomas Institute for Science and Technology',
    years: '12/2021 – 05/2025',
    location: 'TRIVANDRUM, INDIA',
  },
  {
    degree: 'Higher Secondary School / Bio Maths',
    institution: 'Technical Higher Secondary School',
    years: '06/2018 – 03/2020',
    location: 'TRIVANDRUM, INDIA',
  },
];

// ── Additional Activities Data ───────────────────────────────────────────
const additionalActivities = [
  {
    title: 'Design Mentor',
    desc: 'Guiding aspiring designers to grow and succeed.',
    type: 'mentor',
    blobShape: '55% 45% 60% 40% / 40% 55% 45% 60%',
  },
  {
    title: 'Community Contributor',
    desc: 'Actively contributing knowledge and supporting growth.',
    type: 'contributor',
    blobShape: '45% 55% 40% 60% / 60% 40% 60% 40%',
  },
  {
    title: 'Workshop Facilitator',
    desc: 'Hosting interactive design sessions and sprints.',
    type: 'workshop',
    blobShape: '60% 40% 50% 50% / 45% 60% 40% 55%',
  },
  {
    title: 'Managed Creative Teams',
    desc: 'Leading direction and guiding multidisciplinary design teams.',
    type: 'teams',
    blobShape: '50% 50% 40% 60% / 55% 45% 55% 45%',
  },
  {
    title: 'Community Founder',
    desc: 'Community Founder of UX PORT 80',
    type: 'uxport',
    blobShape: '40% 60% 55% 45% / 50% 50% 60% 40%',
  },
];

// ── Testimonials Data ────────────────────────────────────────────────────
const testimonials = [
  {
    id: 1,
    quote: "Working with Abi was one of the best design decisions we made. The attention to detail and ability to translate complex requirements into elegant UI was exceptional.",
    name: "Lipin",
    role: "CTO, Silvalet",
  },
  {
    id: 2,
    quote: "Beyond the craft, what set Abi apart was the clarity of thinking. Every decision was intentional and explained no guesswork.",
    name: "Anil Antony",
    role: "Founder, PulseFrame Studios",
  },
  {
    id: 3,
    quote: "Abi is a talented individual who brings value to every project and is a pleasure to work with.",
    name: "Muhammed R",
    role: "Founder, Pulsetap",
  },
];

// ── Activity Icon Component ──────────────────────────────────────────────
function ActivityIcon({ type }) {
  if (type === 'mentor') {
    return (
      <svg width="68" height="68" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 48L28 32L38 40L52 16" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M42 16H52V26" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="24" r="4.5" fill="#FFFFFF" />
        <path d="M14 36C14 32.6863 16.6863 30 20 30C23.3137 30 26 32.6863 26 36V40H14V36Z" fill="rgba(255,255,255,0.85)" />
        <circle cx="44" cy="32" r="4" fill="#FFFFFF" />
        <path d="M39 44C39 41.2386 41.2386 39 44 39C46.7614 39 49 41.2386 49 44V48H39V44Z" fill="rgba(255,255,255,0.7)" />
      </svg>
    );
  }

  if (type === 'contributor') {
    return (
      <svg width="68" height="68" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M32 48L18 34C14 30 14 23.5 18 19.5C22 15.5 28.5 15.5 32 20C35.5 15.5 42 15.5 46 19.5C50 23.5 50 30 46 34L32 48Z" fill="#FFFFFF" />
        <circle cx="32" cy="12" r="3" fill="rgba(255,255,255,0.9)" />
        <circle cx="48" cy="16" r="2.5" fill="rgba(255,255,255,0.7)" />
        <circle cx="16" cy="16" r="2.5" fill="rgba(255,255,255,0.7)" />
      </svg>
    );
  }

  if (type === 'workshop') {
    return (
      <svg width="68" height="68" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="12" width="36" height="26" rx="3" fill="rgba(255,255,255,0.2)" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M22 22H42M22 28H34" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        <path d="M24 38L18 54M40 38L46 54M32 38V54" stroke="rgba(255,255,255,0.85)" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    );
  }

  if (type === 'teams') {
    return (
      <svg width="68" height="68" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="18" r="5" fill="#FFFFFF" />
        <path d="M24 34C24 29.5817 27.5817 26 32 26C36.4183 26 40 29.5817 40 34V38H24V34Z" fill="#FFFFFF" />
        <circle cx="18" cy="24" r="4" fill="rgba(255,255,255,0.75)" />
        <path d="M12 38C12 34.134 14.6863 31 18 31C21.3137 31 24 34.134 24 38V41H12V38Z" fill="rgba(255,255,255,0.75)" />
        <circle cx="46" cy="24" r="4" fill="rgba(255,255,255,0.75)" />
        <path d="M40 38C40 34.134 42.6863 31 46 31C49.3137 31 52 34.134 52 38V41H40V38Z" fill="rgba(255,255,255,0.75)" />
      </svg>
    );
  }

  if (type === 'uxport') {
    return (
      <svg width="68" height="68" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="16" r="5.5" fill="#FFFFFF" />
        <circle cx="18" cy="42" r="5" fill="rgba(255,255,255,0.85)" />
        <circle cx="46" cy="42" r="5" fill="rgba(255,255,255,0.85)" />
        <path d="M32 21.5V32M32 32L18 37M32 32L46 37" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M18 42H46" stroke="rgba(255,255,255,0.7)" strokeWidth="3" strokeDasharray="4 3" />
      </svg>
    );
  }

  return null;
}

// ── INTERACTIVE SKILLS & TOOLS COMPONENT ─────────────────────────────────
function InteractiveSkills() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedSkillId, setExpandedSkillId] = useState(1); // Default open first skill

  const filteredSkills = activeCategory === 'All'
    ? skillsList
    : skillsList.filter(s => s.category === activeCategory);

  return (
    <div>
      {/* Category Filter Pills */}
      <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
        {SKILL_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.75rem',
              fontWeight: 500,
              letterSpacing: '0.05em',
              padding: '0.5rem 1.125rem',
              borderRadius: '999px',
              border: '1px solid',
              borderColor: activeCategory === cat ? 'var(--c-primary)' : 'var(--c-border)',
              background: activeCategory === cat ? 'var(--c-primary)' : 'transparent',
              color: activeCategory === cat ? 'var(--c-bg)' : 'var(--c-muted)',
              transition: 'all 0.22s ease',
              cursor: 'pointer',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Interactive 2-Column Grid */}
      <motion.div
        layout
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '1.25rem',
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredSkills.map(skill => {
            const isExpanded = expandedSkillId === skill.id;

            return (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div
                  onClick={() => setExpandedSkillId(isExpanded ? null : skill.id)}
                  className="theme-surface theme-border"
                  style={{
                    borderRadius: '6px',
                    borderWidth: '1px',
                    borderStyle: 'solid',
                    borderColor: isExpanded ? 'var(--c-primary)' : 'var(--c-border)',
                    padding: '1.5rem',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: isExpanded ? '0 10px 30px rgba(0,0,0,0.1)' : 'none',
                  }}
                >
                  {/* Skill Card Header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '0.75rem' }}>
                    <div>
                      <span
                        style={{
                          fontFamily: 'Inter, sans-serif',
                          fontSize: '0.625rem',
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          color: 'var(--c-muted)',
                          background: 'rgba(150,150,150,0.1)',
                          padding: '0.2rem 0.5rem',
                          borderRadius: '4px',
                          display: 'inline-block',
                          marginBottom: '0.25rem',
                        }}
                      >
                        {skill.category}
                      </span>
                      <h3 style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', fontWeight: 600, color: 'var(--c-primary)', lineHeight: 1.3 }}>
                        {skill.name}
                      </h3>
                    </div>

                    {/* Expand Indicator */}
                    <motion.div
                      animate={{ rotate: isExpanded ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: isExpanded ? 'var(--c-primary)' : 'rgba(150,150,150,0.1)',
                        color: isExpanded ? 'var(--c-bg)' : 'var(--c-muted)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1rem',
                        flexShrink: 0,
                      }}
                    >
                      +
                    </motion.div>
                  </div>

                  {/* Detail Description (Expanded Content) */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'var(--c-muted)', lineHeight: 1.65, paddingTop: '0.75rem', marginBottom: '1.25rem' }}>
                          {skill.detail}
                        </p>

                        {/* Interactive Tool Badges */}
                        <div>
                          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '0.5rem' }}>
                            Key Tools & Methods:
                          </p>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                            {skill.tools.map((t, idx) => (
                              <span
                                key={idx}
                                style={{
                                  fontFamily: 'Inter, sans-serif',
                                  fontSize: '0.6875rem',
                                  fontWeight: 500,
                                  padding: '0.2rem 0.6rem',
                                  borderRadius: '999px',
                                  background: 'rgba(220, 38, 38, 0.1)',
                                  color: 'var(--c-primary)',
                                  border: '1px solid rgba(220, 38, 38, 0.25)',
                                }}
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

// ── Testimonial Carousel Component ───────────────────────────────────────
function TestimonialCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActive(v => (v + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="page-container section-spacing">
      <ScrollReveal>
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '3rem', transition: 'color 0.45s ease' }}>
          What people say
        </p>
      </ScrollReveal>

      <div style={{ position: 'relative', minHeight: '180px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ maxWidth: '750px' }}>
              <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(1.25rem, 2.5vw, 1.625rem)', color: 'var(--c-primary)', lineHeight: 1.55, marginBottom: '1.75rem', fontStyle: 'italic', transition: 'color 0.45s ease' }}>
                "{testimonials[active].quote}"
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'var(--c-primary)', fontWeight: 500, transition: 'color 0.45s ease' }}>
                {testimonials[active].name}
              </p>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: 'var(--c-muted)', marginTop: '0.2rem', transition: 'color 0.45s ease' }}>
                {testimonials[active].role}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '2rem' }}>
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              width: i === active ? '2rem' : '0.5rem',
              height: '2px',
              borderRadius: '1px',
              background: i === active ? 'var(--c-primary)' : 'var(--c-border)',
              border: 'none',
              transition: 'all 0.3s ease',
              padding: 0,
              cursor: 'pointer',
            }}
          />
        ))}
      </div>
    </section>
  );
}

// ── Main Home / About Page ───────────────────────────────────────────────
export default function Home() {
  const { setTheme } = useTheme();
  const darkTriggerRef = useRef(null);
  const { scrollY } = useScroll();

  useEffect(() => {
    setTheme('light');
  }, [setTheme]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (window.location.pathname !== '/') return;
    if (!darkTriggerRef.current) return;
    const rect = darkTriggerRef.current.getBoundingClientRect();
    const triggerScrollY = latest + rect.top;
    const threshold = triggerScrollY - window.innerHeight * 0.65;
    if (latest >= threshold) {
      setTheme('dark');
    } else {
      setTheme('light');
    }
  });

  return (
    <PageTransition>
      {/* ── HERO SECTION ── */}
      <section
        className="page-container"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
        }}
      >
        {/* Status label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '2.5rem' }}
        >
          <span
            className="status-dot"
            style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22c55e', display: 'inline-block', flexShrink: 0 }}
          />
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', transition: 'color 0.45s ease' }}>
            Designer & Vibe Coder · Open to work
          </p>
        </motion.div>

        {/* Hero headline */}
        <AnimatedHeading
          text={['Designer.', 'Vibecoder.', 'Problem Solver.']}
          tag="h1"
          delay={0.3}
          style={{
            fontFamily: 'DM Serif Display, serif',
            fontSize: 'clamp(2.25rem, 7.5vw, 6.5rem)',
            lineHeight: 1.05,
            color: 'var(--c-primary)',
            marginBottom: '2rem',
            letterSpacing: '-0.01em',
            transition: 'color 0.45s ease',
          }}
        />

        {/* Sub text */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', maxWidth: '520px', lineHeight: 1.7, transition: 'color 0.45s ease', marginBottom: '2.5rem' }}
        >
          Crafting digital products, user interfaces, and human-centered experiences where every detail is considered and nothing is accidental.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem', zIndex: 10 }}
        >
          <Link
            to="/works"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: 'var(--c-pill-bg)',
              color: 'var(--c-pill-fg)',
              borderRadius: '999px',
              padding: '0.875rem 2rem',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8125rem',
              fontWeight: 500,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background 0.45s ease, color 0.45s ease, opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Explore My Works
          </Link>
          <a
            href="/images/ABIKRISHNA S.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: 'transparent',
              color: 'var(--c-primary)',
              borderRadius: '999px',
              padding: '0.875rem 2rem',
              border: '1px solid var(--c-border)',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8125rem',
              fontWeight: 500,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background 0.3s ease, border-color 0.3s ease, color 0.45s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
              e.currentTarget.style.borderColor = 'var(--c-primary)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'var(--c-border)';
            }}
          >
            Download CV
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="hidden md:flex"
          style={{ position: 'absolute', bottom: '2.5rem', left: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
        >
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', transition: 'color 0.45s ease' }}>
            Scroll Down
          </p>
          <motion.svg
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            width="14" height="14" viewBox="0 0 14 14" fill="none"
          >
            <path d="M7 1v12M1 7l6 6 6-6" stroke="var(--c-muted)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        </motion.div>
      </section>

      {/* ── INTRO 2-COLUMN SECTION ── */}
      <div className="page-container">
        <section className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-12 md:gap-20 pb-16 md:pb-24" style={{ alignItems: 'start', borderBottom: '1px solid var(--c-border)' }}>
          {/* Portrait */}
          <ScrollReveal>
            <div style={{ position: 'relative', borderRadius: '4px', overflow: 'hidden', aspectRatio: '3/4', background: '#111111' }}>
              <img
                src="/images/Profile Pic.jpg"
                alt="Abikrishna S Portrait"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </ScrollReveal>

          {/* Bio */}
          <div>
            <ScrollReveal>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.1875rem', color: 'var(--c-primary)', lineHeight: 1.8, marginBottom: '1.75rem', fontWeight: 400 }}>
                I enjoy solving problems through design by creating user-friendly experiences, meaningful visuals, and effective digital solutions. With experience in UI/UX design, I focus on understanding challenges, finding creative solutions, and delivering work that creates real impact.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                I’m always curious, open to new ideas, and driven to make every project better through thoughtful design, visual craft, and collaboration.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', lineHeight: 1.8, marginBottom: '3rem' }}>
                I work best as a bridge between disciplines, comfortable in Figma and in a code editor, able to speak to both designers and engineers with equal fluency. I believe this hybrid perspective leads to better outcomes.
              </p>
            </ScrollReveal>

            {/* Details strip */}
            <ScrollReveal delay={0.2}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {[
                  { label: 'Based in', value: 'Trivandrum, IN' },
                  { label: 'Experience', value: '2+ Years (Professional, Internship & Freelance)' },
                  { label: 'Available for', value: 'Freelance & Full-time' },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBlock: '1rem', borderBottom: '1px solid var(--c-border)' }}>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--c-muted)' }}>{label}</p>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', color: 'var(--c-primary)' }}>{value}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── ADDITIONAL ACTIVITIES SECTION ── */}
        <section className="section-spacing">
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '3.5rem', textAlign: 'center' }}>
              Additional Activities & Impact
            </p>
          </ScrollReveal>
          
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2.5rem 1.5rem',
              justifyContent: 'center',
              alignItems: 'start',
            }}
          >
            {additionalActivities.map((act, i) => (
              <ScrollReveal key={act.title} delay={i * 0.08}>
                <div style={{ textAlign: 'center', padding: '0 0.5rem' }}>
                  {/* Red Blob Badge with White Icon */}
                  <div
                    style={{
                      width: '120px',
                      height: '120px',
                      background: 'linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)',
                      borderRadius: act.blobShape,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1.5rem auto',
                      boxShadow: '0 12px 30px rgba(220, 38, 38, 0.35)',
                      transition: 'transform 0.3s ease, boxShadow 0.3s ease',
                    }}
                  >
                    <ActivityIcon type={act.type} />
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '1.0625rem',
                      fontWeight: 700,
                      color: 'var(--c-primary)',
                      marginBottom: '0.4rem',
                      lineHeight: 1.3,
                    }}
                  >
                    {act.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '0.8125rem',
                      color: 'var(--c-muted)',
                      lineHeight: 1.5,
                      maxWidth: '220px',
                      margin: '0 auto',
                    }}
                  >
                    {act.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ── INTERACTIVE SKILLS & TOOLS SECTION ── */}
        <section ref={darkTriggerRef} className="section-spacing" style={{ borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '2.5rem' }}>
              Skills & Tools
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <InteractiveSkills />
          </ScrollReveal>
        </section>

        {/* ── WORK EXPERIENCE TIMELINE ── */}
        <section className="section-spacing" style={{ borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '3.5rem' }}>
              Work Experience
            </p>
          </ScrollReveal>
          <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '1px solid var(--c-border)' }}>
            {experience.map((exp, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div style={{ marginBottom: '3.5rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-2.375rem', top: '0.4rem', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--c-border)', border: '1px solid var(--c-muted)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: 'var(--c-primary)' }}>{exp.company}</p>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'var(--c-muted)', marginTop: '0.2rem' }}>{exp.role} {exp.location ? `· ${exp.location}` : ''}</p>
                    </div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)', fontVariantNumeric: 'tabular-nums', paddingTop: '0.3rem' }}>{exp.years}</p>
                  </div>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', color: 'var(--c-muted)', lineHeight: 1.7 }}>{exp.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ── EDUCATION SECTION ── */}
        <section className="section-spacing" style={{ borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '3.5rem' }}>
              Education
            </p>
          </ScrollReveal>
          <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '1px solid var(--c-border)' }}>
            {education.map((edu, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div style={{ marginBottom: '2.5rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-2.375rem', top: '0.4rem', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--c-border)', border: '1px solid var(--c-muted)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div>
                      <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.1875rem', color: 'var(--c-primary)' }}>{edu.degree}</p>
                      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'var(--c-muted)', marginTop: '0.2rem' }}>{edu.institution} · {edu.location}</p>
                    </div>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)', fontVariantNumeric: 'tabular-nums', paddingTop: '0.3rem' }}>{edu.years}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      </div>

      {/* ── TESTIMONIALS SECTION ── */}
      <div style={{ borderTop: '1px solid var(--c-border)', transition: 'border-color 0.45s ease' }}>
        <TestimonialCarousel />
      </div>

      {/* ── VALUES MARQUEE ── */}
      <MarqueeDivider items={['Clarity', 'Precision', 'Intention', 'Craft', 'Detail', 'Curiosity']} speed={14} />

      {/* ── CLOSING CONTACT CTA ── */}
      <section
        className="page-container section-spacing"
        style={{
          textAlign: 'center',
          borderTop: '1px solid var(--c-border)',
        }}
      >
        <ScrollReveal>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '2rem', transition: 'color 0.45s ease' }}>
            Let's collaborate
          </p>
        </ScrollReveal>
        <div style={{ marginBottom: '1.5rem' }}>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2.5rem, 6vw, 5rem)', color: 'var(--c-primary)', lineHeight: 1.1, transition: 'color 0.45s ease' }}
          >
            Have a project in mind?
          </motion.h2>
        </div>
        <ScrollReveal delay={0.15}>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', marginBottom: '2.5rem', transition: 'color 0.45s ease' }}>
            I'm currently available for new projects. Let's make something great.
          </p>
          <Link
            to="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: 'var(--c-pill-bg)',
              color: 'var(--c-pill-fg)',
              borderRadius: '999px',
              padding: '0.875rem 2rem',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8125rem',
              fontWeight: 500,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              transition: 'background 0.45s ease, color 0.45s ease, opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
          >
            Get a Quote
          </Link>
        </ScrollReveal>
      </section>
    </PageTransition>
  );
}
