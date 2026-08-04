import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { ScrollAnimatedHeading } from '../components/AnimatedHeading';
import MarqueeDivider from '../components/MarqueeDivider';
import { useTheme } from '../context/ThemeContext';

const skillsList = [
  { name: 'User Research & Usability Testing', detail: 'Planning and executing user interviews, usability tests, persona creation, and journey mapping to inform product decisions.' },
  { name: 'User Flows & Journey Mapping', detail: 'Designing clear user flows, information architecture, and journey maps that reduce friction and improve accessibility.' },
  { name: 'Mobile App Design', detail: 'Designing native iOS and Android mobile applications with pixel precision and smooth interactions.' },
  { name: 'Web & Responsive Design', detail: 'Designing adaptive, scalable web layouts and landing pages with clear visual hierarchy.' },
  { name: 'Wireframing & Prototyping', detail: 'Creating rapid low-fidelity concepts and interactive high-fidelity prototypes.' },
  { name: 'Design Systems', detail: 'Building tokenized component libraries with Figma variables, documented for engineering.' },
  { name: 'Dashboard Design', detail: 'Designing complex data visualisations and administrative user interfaces for clarity.' },
];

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

const additionalActivities = [
  'Design Mentor',
  'Community Contributor',
  'Workshop Facilitator',
  'Managed Creative Teams',
  'Achieved 5K+ Karma Points, µlearn Foundation',
  'UX PORT 80 Coordinator',
  'Built Personal Design Projects',
];

function SkillAccordion({ skills: skillList }) {
  const [open, setOpen] = useState(null);

  return (
    <div>
      {skillList.map((skill, i) => (
        <div
          key={skill.name}
          style={{ borderBottom: '1px solid rgba(240,236,228,0.08)' }}
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '1.125rem 0',
              background: 'none',
              border: 'none',
              textAlign: 'left',
            }}
          >
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', color: 'var(--c-primary)', fontWeight: 400 }}>
              {skill.name}
            </span>
            <motion.span
              animate={{ rotate: open === i ? 45 : 0 }}
              transition={{ duration: 0.2 }}
              style={{ color: 'var(--c-muted)', fontSize: '1.25rem', lineHeight: 1, display: 'inline-block' }}
            >
              +
            </motion.span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ overflow: 'hidden' }}
              >
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'var(--c-muted)', lineHeight: 1.7, paddingBottom: '1.25rem' }}>
                  {skill.detail}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function About() {
  const { setTheme } = useTheme();
  const skillsRef = useRef(null);
  const { scrollY } = useScroll();

  useEffect(() => {
    setTheme('light');
  }, [setTheme]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    if (window.location.pathname !== '/about') return;
    if (!skillsRef.current) return;
    const rect = skillsRef.current.getBoundingClientRect();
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
      <div className="page-container">
        {/* ── PAGE HERO ── */}
        <div className="hero-spacing">
          <ScrollAnimatedHeading
            text={['Designer.', 'Vibecoder.', 'Problem Solver.']}
            tag="h1"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.25rem, 7vw, 6rem)',
              color: 'var(--c-primary)',
              lineHeight: 1.05,
            }}
          />
        </div>

        {/* ── INTRO 2-COL ── */}
        <section className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-12 md:gap-20 pb-16 md:pb-24" style={{ alignItems: 'start', borderBottom: '1px solid var(--c-border)' }}>
          {/* Portrait */}
          <ScrollReveal>
            <div style={{ position: 'relative', borderRadius: '2px', overflow: 'hidden', aspectRatio: '3/4', background: '#111111' }}>
              <img
                src="/images/Profile Pic.jpg"
                alt="Workspace"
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

        {/* ── SKILLS ── */}
        <section ref={skillsRef} className="section-spacing">
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '3.5rem' }}>
              Skills & Tools
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SkillAccordion skills={skillsList} />
          </ScrollReveal>
        </section>

        {/* ── EXPERIENCE ── */}
        <section className="section-spacing" style={{ borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '3.5rem' }}>
              Experience
            </p>
          </ScrollReveal>
          <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '1px solid var(--c-border)' }}>
            {experience.map((exp, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div style={{ marginBottom: '3.5rem', position: 'relative' }}>
                  {/* dot */}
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

        {/* ── EDUCATION ── */}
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

        {/* ── ADDITIONAL ACTIVITIES ── */}
        <section className="section-spacing" style={{ borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '2.5rem' }}>
              Additional Activities & Impact
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {additionalActivities.map((act, i) => (
                <span
                  key={i}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.875rem',
                    color: 'var(--c-primary)',
                    background: 'var(--c-border)',
                    padding: '0.5rem 1rem',
                    borderRadius: '999px',
                    border: '1px solid rgba(240,236,228,0.1)',
                  }}
                >
                  {act}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </section>
      </div>

      {/* ── VALUES MARQUEE ── */}
      <MarqueeDivider items={['Clarity', 'Precision', 'Intention', 'Craft', 'Detail', 'Curiosity']} speed={14} />

      {/* ── CLOSING CTA ── */}
      <div style={{ padding: '8rem 2.5rem', textAlign: 'center' }}>
        <ScrollReveal>
          <div style={{ marginBottom: '1.5rem' }}>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 5vw, 4rem)', color: 'var(--c-primary)', lineHeight: 1.15 }}
            >
              Interested in working together?
            </motion.h2>
          </div>
          <Link
            to="/contact"
            style={{
              display: 'inline-flex',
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
              marginTop: '1.5rem',
            }}
          >
            Get a Quote
          </Link>
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}
