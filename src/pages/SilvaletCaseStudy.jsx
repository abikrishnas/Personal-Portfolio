import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

// ======================================================================
// 🔗 PASTE YOUR FIGMA OR PROTOTYPE EMBED LINK BELOW:
// Replace PROTOTYPE_EMBED_URL with your Figma embed URL or prototype link.
// Format: "https://www.figma.com/embed?embed_host=share&url=YOUR_FIGMA_URL"
// ======================================================================
const PROTOTYPE_EMBED_URL = "https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2F5RQ8W7qZOl6NyHw6pvNLGi%2FSilvalet%3Fnode-id%3D67-5136%26p%3Df%26viewport%3D882%252C-8%252C0.03%26t%3DjkI5a1gsynjvgwB6-1%26scaling%3Dscale-down%26content-scaling%3Dfixed%26starting-point-node-id%3D67%253A5136%26page-id%3D62%253A5070";

// ======================================================================
// 📐 DEFAULT PROTOTYPE VIEWPORT HEIGHT:
// Change this value (e.g. '520px', '650px', '800px') to adjust the iframe height.
// ======================================================================
const DEFAULT_VIEWPORT_HEIGHT = '750px';

export default function SilvaletCaseStudy() {
  // State for user customizable prototype link & viewport height
  const [customPrototypeUrl, setCustomPrototypeUrl] = useState(PROTOTYPE_EMBED_URL);
  const [viewportHeight, setViewportHeight] = useState(DEFAULT_VIEWPORT_HEIGHT);
  const [inputUrl, setInputUrl] = useState('');
  const [showInputBar, setShowInputBar] = useState(false);

  // Next projects list for footer recommendation
  const currentIndex = projects.findIndex((p) => p.slug === 'Silvalet');
  const nextProjects = [];
  if (currentIndex !== -1) {
    for (let i = 1; i <= 3; i++) {
      nextProjects.push(projects[(currentIndex + i) % projects.length]);
    }
  }

  // State for interactive persona tab selection
  const [activePersona, setActivePersona] = useState(0);

  // State for interactive Primary Flow step timeline
  const [activeStep, setActiveStep] = useState(0);

  const personas = [
    {
      name: 'Arjun Nair',
      role: 'BUSY SON · 32',
      badge: 'Primary Segment',
      quote: '"I need a verified caregiver my parents can trust without me having to supervise every single visit."',
      goals: ['Ensure parents are safe', 'Book trusted help quickly'],
      painPoints: ['No time to manage care', 'Fear of unreliable helpers'],
      needs: ['Verified caregivers', 'Easy booking and tracking'],
    },
    {
      name: 'Meera Krishnan',
      role: 'NRI DAUGHTER · 35, DUBAI',
      badge: 'Primary Segment',
      quote: '"Living in a different time zone means I constantly worry. I need real-time visibility into who is attending to mom."',
      goals: ['Monitor parents remotely', 'Emergency support anytime'],
      painPoints: ['Lack of visibility', 'Time zone gap and communication delay'],
      needs: ['Instant notifications', 'Direct updates from bystanders', 'Emergency booking'],
    },
    {
      name: 'Raghavan Nair',
      role: 'ELDERLY USER · 72',
      badge: 'Secondary Segment',
      quote: '"I want companionship and help with outings, but I want my dignity and independence preserved."',
      goals: ['Maintain independence', 'Have a friendly companion to talk to'],
      painPoints: ['Loneliness and isolation', 'Difficulty moving around or traveling'],
      needs: ['Friendly companion', 'Warm elder-friendly accessible interface'],
    },
    {
      name: 'Shyam',
      role: 'HOSPITAL ATTENDEE SEEKER · 40',
      badge: 'Recurring Segment',
      quote: '"When a family member is admitted, I need immediate standby assistance without phone tag delays."',
      goals: ['Arrange temporary hospital support instantly'],
      painPoints: ['Last minute urgency', 'No reliable local contacts'],
      needs: ['Instant 1-tap booking', 'Real-time caregiver availability visibility'],
    },
  ];

  const primaryFlowSteps = [
    { num: '01', title: 'Splash' },
    { num: '02', title: 'Onboarding (3 screens)' },
    { num: '03', title: 'Login / Signup' },
    { num: '04', title: 'Home' },
    { num: '05', title: 'Select & Detail Service' },
    { num: '06', title: 'Date, Time & Address' },
    { num: '07', title: 'Payment & Confirmation' },
    { num: '08', title: 'Live Tracking' },
    { num: '09', title: 'Post-Service' },
  ];

  // Helper to format pasted Figma links into embed iframe URLs
  const getEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('figma.com/embed')) return url;
    if (url.includes('figma.com/file/') || url.includes('figma.com/design/') || url.includes('figma.com/proto/')) {
      return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
    }
    return url;
  };

  const handleApplyUrl = (e) => {
    e.preventDefault();
    if (inputUrl.trim()) {
      setCustomPrototypeUrl(getEmbedUrl(inputUrl.trim()));
      setShowInputBar(false);
    }
  };

  return (
    <PageTransition>
      <article className="theme-bg theme-text" style={{ minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
        
        {/* ── SECTION 00: HERO COVER PAGE ── */}
        <section
          style={{
            position: 'relative',
            paddingTop: '6.5rem',
            paddingBottom: '5rem',
            borderBottom: '1px solid var(--c-border)',
            overflow: 'hidden',
          }}
        >
          {/* Subtle background glow effect using surface color */}
          <div
            style={{
              position: 'absolute',
              top: '-15%',
              right: '-10%',
              width: '600px',
              height: '600px',
              background: 'radial-gradient(circle, var(--c-surface) 0%, transparent 70%)',
              pointerEvents: 'none',
            }}
          />

          <div className="px-5 md:px-12" style={{ maxWidth: '1240px', margin: '0 auto', position: 'relative' }}>
            {/* Top Category Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--c-muted)',
                marginBottom: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <span style={{ display: 'inline-block', width: '24px', height: '1px', background: 'var(--c-muted)' }} />
              UX / PRODUCT DESIGN CASE STUDY
            </motion.div>

            <div>
              <div style={{ maxWidth: '860px' }}>
                {/* Subtitle / Tagline */}
                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.6 }}
                  style={{
                    fontFamily: 'DM Serif Display, serif',
                    fontStyle: 'italic',
                    fontSize: 'clamp(1.2rem, 2.5vw, 1.65rem)',
                    color: 'var(--c-muted)',
                    marginBottom: '0.5rem',
                  }}
                >
                  Elderly care, reimagined for the family
                </motion.p>

                {/* Main Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    fontFamily: 'DM Serif Display, serif',
                    fontSize: 'clamp(3.5rem, 8vw, 6.5rem)',
                    lineHeight: 1.02,
                    letterSpacing: '-0.02em',
                    color: 'var(--c-primary)',
                    marginBottom: '1.75rem',
                  }}
                >
                  Silvalet
                </motion.h1>

                {/* Pitch / Summary */}
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.7 }}
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
                    lineHeight: 1.6,
                    color: 'var(--c-muted)',
                    maxWidth: '780px',
                    fontWeight: 300,
                    marginBottom: '3rem',
                  }}
                >
                  Designing a trustworthy booking experience for elderly home & hospital care, from research to a mobile app framework families can rely on.
                </motion.p>
              </div>
            </div>

            {/* Metadata Footer Bar (4 Columns) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              style={{
                marginTop: '4rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--c-border)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '2rem',
              }}
            >
              <div>
                <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '0.5rem' }}>
                  ROLE
                </p>
                <p style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--c-primary)' }}>UX / Product Designer</p>
              </div>

              <div>
                <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '0.5rem' }}>
                  FOCUS
                </p>
                <p style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--c-primary)' }}>Research, IA & Interaction Design</p>
              </div>

              <div>
                <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '0.5rem' }}>
                  PLATFORM
                </p>
                <p style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--c-primary)' }}>Mobile App (iOS / Android)</p>
              </div>

              <div>
                <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '0.5rem' }}>
                  DELIVERABLES
                </p>
                <p style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--c-primary)' }}>Personas, Flows, IA, Design Principles</p>
              </div>
            </motion.div>

            {/* Tagline Callout */}
            <div style={{ marginTop: '2.5rem', fontStyle: 'italic', fontFamily: 'DM Serif Display, serif', fontSize: '1.15rem', color: 'var(--c-muted)' }}>
              "Care you can rely on."
            </div>
          </div>
        </section>


        {/* ── SECTION 01: PRODUCT UNDERSTANDING ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem', marginBottom: '2.5rem' }}>
              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: 'var(--c-muted)' }}>01</span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--c-primary)' }}>
                Product Understanding
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p style={{ fontSize: '1.25rem', lineHeight: 1.8, color: 'var(--c-muted)', maxWidth: '960px', marginBottom: '3.5rem' }}>
              Silvalet provides on-demand elderly care and support services for families who can't always be physically present, including hospital and home bystanders, daily assistance, and companionship, booked the way you'd book a cab.
            </p>
          </ScrollReveal>

          {/* Two Column Grid: What Silvalet Offers vs Core Value Proposition */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Column 1: What Silvalet Offers */}
            <ScrollReveal delay={0.15}>
              <div className="theme-surface theme-border" style={{ borderRadius: '8px', padding: '2rem', height: '100%' }}>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.35rem', color: 'var(--c-primary)', marginBottom: '1.5rem' }}>
                  What Silvalet offers
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyle: 'none' }}>
                  {[
                    'Hospital & home bystanders',
                    'Feeding, bathing & movement assistance',
                    'Companionship services',
                    'Daily assistance & mobility help (doctor visits, outings, shopping)',
                    'Outings with or without driving, to religious places, functions, errands, or appointments',
                  ].map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--c-muted)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                      <span style={{ color: 'var(--c-primary)' }}>•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Column 2: Core Value Proposition */}
            <ScrollReveal delay={0.2}>
              <div className="theme-surface theme-border" style={{ borderRadius: '8px', padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <div>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.35rem', color: 'var(--c-primary)', marginBottom: '1.5rem' }}>
                    Core value proposition
                  </h3>

                  {/* Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.75rem' }}>
                    {['Emotional + physical support', 'Peace of mind for families', 'Flexible scheduling'].map((pill, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: 'var(--c-pill-bg)',
                          color: 'var(--c-pill-fg)',
                          borderRadius: '999px',
                          padding: '0.45rem 1rem',
                          fontSize: '0.8125rem',
                          fontWeight: 500,
                        }}
                      >
                        {pill}
                      </span>
                    ))}
                  </div>

                  <p style={{ color: 'var(--c-muted)', fontSize: '0.95rem', lineHeight: 1.7 }}>
                    Care can be booked part-time, full-time, or overnight, built around the family's schedule, not a fixed shift.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Design Brief Box */}
          <ScrollReveal delay={0.25}>
            <div
              className="theme-surface2 theme-border"
              style={{
                borderRadius: '8px',
                padding: '2.5rem',
                marginBottom: '3rem',
              }}
            >
              <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '1rem' }}>
                DESIGN BRIEF
              </p>
              <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)', color: 'var(--c-primary)', lineHeight: 1.5 }}>
                Design an app that makes booking elderly care effortless, earns trust and a felt sense of safety, and coordinates care in real time while quietly reducing the anxiety families carry when they can't be there themselves.
              </p>
            </div>
          </ScrollReveal>

          {/* Primary vs Secondary Goals Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ScrollReveal delay={0.3}>
              <div className="theme-surface theme-border" style={{ borderRadius: '8px', padding: '2rem' }}>
                <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: 'var(--c-primary)', marginBottom: '1.25rem' }}>
                  Primary goal
                </h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none' }}>
                  {['Easy booking of elderly care services', 'Trust & safety perception', 'Real-time coordination'].map((g, idx) => (
                    <li key={idx} style={{ color: 'var(--c-muted)', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--c-primary)' }}>•</span> {g}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.35}>
              <div className="theme-surface theme-border" style={{ borderRadius: '8px', padding: '2rem' }}>
                <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: 'var(--c-primary)', marginBottom: '1.25rem' }}>
                  Secondary goals
                </h4>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', listStyle: 'none' }}>
                  {[
                    'Reduce anxiety of family members',
                    'Provide transparency: who is coming, when, what service',
                    'Build emotional connection',
                  ].map((g, idx) => (
                    <li key={idx} style={{ color: 'var(--c-muted)', fontSize: '0.9375rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{ color: 'var(--c-primary)' }}>•</span> {g}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>


        {/* ── SECTION 02: WHO WE'RE DESIGNING FOR ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto', borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem', marginBottom: '2.5rem' }}>
              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: 'var(--c-muted)' }}>02</span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--c-primary)' }}>
                Who We're Designing For
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--c-muted)', maxWidth: '960px', marginBottom: '3rem' }}>
              Care decisions are rarely made by one person. I mapped four segments who each touch the product differently: the family member who books, and the elder who receives care.
            </p>
          </ScrollReveal>

          {/* 4 Segment Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                tag: 'PRIMARY',
                title: 'Working Professionals',
                desc: 'Age 25 to 45. No time to personally care for parents; need a caregiver they can trust without supervising every visit.',
              },
              {
                tag: 'PRIMARY',
                title: 'NRIs / Remote Family',
                desc: 'Live across time zones and distance from parents; need remote monitoring and the ability to book from anywhere.',
              },
              {
                tag: 'SECONDARY',
                title: 'Elderly Users',
                desc: 'The care recipients themselves: need companionship, dignity, and a sense of independence preserved, not taken away.',
              },
              {
                tag: 'RECURRING',
                title: 'Recurrent Patients',
                desc: 'Need monthly hospital checkups and blood tests, with assistance booking the next visit before this one even ends.',
              },
            ].map((seg, idx) => (
              <ScrollReveal key={idx} delay={0.1 + idx * 0.05}>
                <div className="theme-surface theme-border" style={{ borderRadius: '8px', padding: '1.5rem', height: '100%' }}>
                  <span style={{ fontSize: '0.625rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--c-muted)' }}>
                    {seg.tag}
                  </span>
                  <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.2rem', color: 'var(--c-primary)', marginTop: '0.5rem', marginBottom: '0.75rem' }}>
                    {seg.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--c-muted)', lineHeight: 1.6 }}>{seg.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Personas Header */}
          <ScrollReveal>
            <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.75rem', color: 'var(--c-primary)', marginBottom: '1.5rem' }}>
              User Personas Breakdown
            </h3>
          </ScrollReveal>

          {/* Interactive Persona Selector / Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Nav List */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {personas.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePersona(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '1.35rem 1.5rem',
                    borderRadius: '8px',
                    background: activePersona === idx ? 'var(--c-surface2)' : 'var(--c-surface)',
                    border: activePersona === idx ? '1px solid var(--c-primary)' : '1px solid var(--c-border)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.35rem', color: 'var(--c-primary)' }}>{p.name}</p>
                    <span style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--c-muted)', border: '1px solid var(--c-border)', padding: '0.25rem 0.6rem', borderRadius: '4px' }}>
                      {p.badge}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--c-muted)', letterSpacing: '0.05em' }}>{p.role}</p>
                </button>
              ))}
            </div>

            {/* Right Persona Detail Card */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePersona}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="theme-surface theme-border"
                  style={{
                    borderRadius: '12px',
                    padding: '2.5rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
                    <div>
                      <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2.25rem', color: 'var(--c-primary)' }}>
                        {personas[activePersona].name}
                      </h4>
                      <p style={{ fontSize: '0.9375rem', fontWeight: 600, color: 'var(--c-muted)', letterSpacing: '0.12em', textTransform: 'uppercase', marginTop: '0.35rem' }}>
                        {personas[activePersona].role}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Goals */}
                    <div className="theme-surface2 theme-border" style={{ padding: '1.5rem', borderRadius: '8px', borderTop: '3px solid #10B981' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', display: 'inline-block' }} />
                        <p style={{ fontSize: '0.875rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-primary)' }}>
                          GOALS
                        </p>
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {personas[activePersona].goals.map((g, i) => (
                          <li key={i} style={{ fontSize: '1.05rem', color: 'var(--c-primary)', lineHeight: 1.55 }}>
                            <span style={{ color: '#10B981', marginRight: '0.5rem', fontWeight: 'bold' }}>✓</span>{g}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Pain Points */}
                    <div className="theme-surface2 theme-border" style={{ padding: '1.5rem', borderRadius: '8px', borderTop: '3px solid #EF4444' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444', display: 'inline-block' }} />
                        <p style={{ fontSize: '0.875rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-primary)' }}>
                          PAIN POINTS
                        </p>
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {personas[activePersona].painPoints.map((p, i) => (
                          <li key={i} style={{ fontSize: '1.05rem', color: 'var(--c-primary)', lineHeight: 1.55 }}>
                            <span style={{ color: '#EF4444', marginRight: '0.5rem', fontWeight: 'bold' }}>✕</span>{p}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Needs */}
                    <div className="theme-surface2 theme-border" style={{ padding: '1.5rem', borderRadius: '8px', borderTop: '3px solid #3B82F6' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3B82F6', display: 'inline-block' }} />
                        <p style={{ fontSize: '0.875rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-primary)' }}>
                          NEEDS
                        </p>
                      </div>
                      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {personas[activePersona].needs.map((n, i) => (
                          <li key={i} style={{ fontSize: '1.05rem', color: 'var(--c-primary)', lineHeight: 1.55 }}>
                            <span style={{ color: '#3B82F6', marginRight: '0.5rem', fontWeight: 'bold' }}>★</span>{n}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>


        {/* ── SECTION 03: RESEARCH INSIGHTS ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto', borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem', marginBottom: '2.5rem' }}>
              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: 'var(--c-muted)' }}>03</span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--c-primary)' }}>
                Research Insights
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--c-muted)', maxWidth: '960px', marginBottom: '3.5rem' }}>
              Beyond Cheryl (a fifth persona covering health-tourism visitors), every pain point I collected fell into one of three buckets: what's broken functionally, what's felt emotionally, and what's missing in the current digital experience.
            </p>
          </ScrollReveal>

          {/* Persona Spotlight Card — Cheryl Martin */}
          <ScrollReveal delay={0.15}>
            <div
              className="theme-surface2 theme-border"
              style={{
                borderRadius: '8px',
                padding: '2rem',
                marginBottom: '3.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--c-primary)' }} />
                <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: 'var(--c-primary)' }}>
                  Persona Spotlight: Cheryl Martin, Health Tourism · 45
                </h4>
              </div>
              <p style={{ fontSize: '0.95rem', color: 'var(--c-muted)', lineHeight: 1.7 }}>
                Visiting the city solely for medical treatment as an NRI/foreigner, with hospital bystanding and post-operation outing needs, and no trusted local contact. Needs a trusted bystander she can book before she even lands.
              </p>
            </div>
          </ScrollReveal>

          {/* 3 Buckets: Functional, Emotional, UX Gaps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Bucket 1 */}
            <ScrollReveal delay={0.2}>
              <div className="theme-surface theme-border" style={{ borderRadius: '8px', padding: '2rem', height: '100%' }}>
                <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.35rem', color: 'var(--c-primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '0.75rem' }}>
                  Functional
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    'Finding trusted caregivers',
                    'Booking urgency, especially for hospital cases',
                    'Lack of real-time tracking',
                  ].map((item, i) => (
                    <li key={i} style={{ color: 'var(--c-muted)', fontSize: '0.9375rem', display: 'flex', gap: '0.75rem' }}>
                      <span style={{ color: 'var(--c-primary)' }}>•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Bucket 2 */}
            <ScrollReveal delay={0.25}>
              <div className="theme-surface theme-border" style={{ borderRadius: '8px', padding: '2rem', height: '100%' }}>
                <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.35rem', color: 'var(--c-primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '0.75rem' }}>
                  Emotional
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    'Fear of neglect or mistreatment',
                    'Guilt from not being physically present',
                  ].map((item, i) => (
                    <li key={i} style={{ color: 'var(--c-muted)', fontSize: '0.9375rem', display: 'flex', gap: '0.75rem' }}>
                      <span style={{ color: 'var(--c-primary)' }}>•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Bucket 3 */}
            <ScrollReveal delay={0.3}>
              <div className="theme-surface theme-border" style={{ borderRadius: '8px', padding: '2rem', height: '100%' }}>
                <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.35rem', color: 'var(--c-primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '0.75rem' }}>
                  UX Gaps in Current Site
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    'No clear booking flow',
                    'No service comparison',
                    'No pricing transparency',
                    'No digital-first experience',
                  ].map((item, i) => (
                    <li key={i} style={{ color: 'var(--c-muted)', fontSize: '0.9375rem', display: 'flex', gap: '0.75rem' }}>
                      <span style={{ color: 'var(--c-primary)' }}>•</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>

          {/* The Insight Highlight Banner */}
          <ScrollReveal delay={0.35}>
            <div
              className="theme-surface2 theme-border"
              style={{
                borderRadius: '8px',
                padding: '2.5rem',
              }}
            >
              <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '1rem' }}>
                THE INSIGHT
              </p>
              <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)', color: 'var(--c-primary)', lineHeight: 1.5 }}>
                Every persona is really solving for the same feeling: <span style={{ fontStyle: 'italic' }}>"Is this person I can't see actually safe with my family?"</span> Booking friction is a symptom: trust is the real product to design for.
              </p>
            </div>
          </ScrollReveal>
        </section>


        {/* ── SECTION 04: FROM RESEARCH TO DESIGN OPPORTUNITIES ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto', borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem', marginBottom: '2.5rem' }}>
              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: 'var(--c-muted)' }}>04</span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--c-primary)' }}>
                From Research to Design Opportunities
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--c-muted)', maxWidth: '960px', marginBottom: '3.5rem' }}>
              I translated the pain points into a feature backlog split two ways: what the product cannot ship without, and what would make Silvalet feel distinct from a generic services marketplace.
            </p>
          </ScrollReveal>

          {/* Must-Haves Backlog Table / Cards */}
          <ScrollReveal delay={0.15}>
            <div style={{ marginBottom: '3.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid var(--c-border)', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--c-primary)', textTransform: 'uppercase' }}>
                  MUST-HAVE FEATURES
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--c-muted)', textTransform: 'uppercase' }}>
                  WHY IT MATTERS
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { num: '01', title: 'Time-slot booking', desc: 'Removes the back-and-forth of coordinating a visit by phone' },
                  { num: '02', title: 'Caregiver profile visibility', desc: 'Shown once a caregiver is assigned, building trust without overwhelming choice upfront' },
                  { num: '03', title: 'Live tracking / status updates', desc: 'Directly answers "who is coming, when" for anxious family members' },
                  { num: '04', title: 'Emergency booking', desc: 'Covers last-minute hospital urgency, the sharpest pain point in the research' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center theme-surface theme-border"
                    style={{
                      borderRadius: '6px',
                      padding: '1.25rem 1.5rem',
                    }}
                  >
                    <div className="md:col-span-5 flex items-center gap-4">
                      <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: 'var(--c-muted)' }}>{item.num}</span>
                      <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.15rem', color: 'var(--c-primary)' }}>{item.title}</span>
                    </div>
                    <div className="md:col-span-7" style={{ color: 'var(--c-muted)', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Differentiators Backlog Table / Cards */}
          <ScrollReveal delay={0.2}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.75rem', borderBottom: '1px solid var(--c-border)', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--c-primary)', textTransform: 'uppercase' }}>
                  DIFFERENTIATOR FEATURES
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--c-muted)', textTransform: 'uppercase' }}>
                  WHY IT MATTERS
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { num: '01', title: 'Emotional design, human touch', desc: 'Counters the "faceless marketplace" feeling competitors default to' },
                  { num: '02', title: 'Quick call / WhatsApp integration', desc: 'Meets families on the channel they already trust for urgent updates' },
                  { num: '03', title: 'Activity logs', desc: 'Shows exactly what the caregiver did during the visit, closing the guilt gap' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center theme-surface2 theme-border"
                    style={{
                      borderRadius: '6px',
                      padding: '1.25rem 1.5rem',
                    }}
                  >
                    <div className="md:col-span-5 flex items-center gap-4">
                      <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: 'var(--c-muted)' }}>{item.num}</span>
                      <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.15rem', color: 'var(--c-primary)' }}>{item.title}</span>
                    </div>
                    <div className="md:col-span-7" style={{ color: 'var(--c-muted)', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>


        {/* ── SECTION 05: DESIGN PRINCIPLES ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto', borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem', marginBottom: '2.5rem' }}>
              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: 'var(--c-muted)' }}>05</span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--c-primary)' }}>
                Design Principles
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--c-muted)', maxWidth: '960px', marginBottom: '3.5rem' }}>
              Four principles set to guide every screen decision, each one a direct answer to a research finding, not a generic heuristic.
            </p>
          </ScrollReveal>

          {/* 4 Numbered Principles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                num: '01',
                title: 'Trust First',
                desc: 'Answers the fear of neglect and "who is this stranger in my parents\' home."',
                tags: ['Verified badges', 'Reviews', 'Transparent info'],
              },
              {
                num: '02',
                title: 'Simplicity',
                desc: 'Booking has to work for a 72-year-old and a time-poor professional in the same tap count.',
                tags: ['Minimal steps', 'Large, elder-friendly buttons'],
              },
              {
                num: '03',
                title: 'Emotional Design',
                desc: 'Care is not a commodity purchase: the interface shouldn\'t read like one.',
                tags: ['Warm colors', 'Human-centric copy'],
              },
              {
                num: '04',
                title: 'Accessibility',
                desc: 'Elderly end-users interact with the product too, even if they rarely book it themselves.',
                tags: ['Large fonts', 'Voice support (future scope)'],
              },
            ].map((p, idx) => (
              <ScrollReveal key={idx} delay={0.1 + idx * 0.08}>
                <div
                  className="theme-surface theme-border"
                  style={{
                    borderRadius: '8px',
                    padding: '2.25rem',
                    position: 'relative',
                    overflow: 'hidden',
                    height: '100%',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '0.5rem',
                      right: '1.25rem',
                      fontFamily: 'DM Serif Display, serif',
                      fontSize: '4.5rem',
                      color: 'var(--c-border)',
                      lineHeight: 1,
                      userSelect: 'none',
                    }}
                  >
                    {p.num}
                  </span>

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.5rem', color: 'var(--c-muted)', display: 'block', marginBottom: '0.25rem' }}>
                      {p.num}
                    </span>
                    <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.75rem', color: 'var(--c-primary)', marginBottom: '0.75rem' }}>
                      {p.title}
                    </h3>
                    <p style={{ fontSize: '0.95rem', color: 'var(--c-muted)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                      {p.desc}
                    </p>

                    {/* Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                      {p.tags.map((t, i) => (
                        <span
                          key={i}
                          className="theme-surface2 theme-border"
                          style={{
                            color: 'var(--c-primary)',
                            padding: '0.3rem 0.75rem',
                            borderRadius: '4px',
                            fontSize: '0.75rem',
                            fontWeight: 500,
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>


        {/* ── SECTION 06: INFORMATION ARCHITECTURE ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto', borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem', marginBottom: '2.5rem' }}>
              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: 'var(--c-muted)' }}>06</span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--c-primary)' }}>
                Information Architecture
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <p style={{ fontSize: '1.2rem', lineHeight: 1.8, color: 'var(--c-muted)', maxWidth: '960px', marginBottom: '3rem' }}>
              A flat, five-tab-deep structure, deliberately shallow so nothing important is ever more than a couple of taps from Home.
            </p>
          </ScrollReveal>

          {/* High-level Flow Pipeline Banner */}
          <ScrollReveal delay={0.15}>
            <div
              className="theme-surface theme-border"
              style={{
                borderRadius: '8px',
                padding: '1.75rem 2rem',
                marginBottom: '3.5rem',
              }}
            >
              <p style={{ fontSize: '0.6875rem', fontWeight: 700, letterSpacing: '0.18em', color: 'var(--c-muted)', textTransform: 'uppercase', marginBottom: '1rem' }}>
                APPLICATION FLOW STRUCTURE
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm font-medium">
                {['Splash', 'Onboarding', 'Login / Signup', 'Home', 'Services', 'Book Now', 'My Bookings', 'Profile'].map((step, idx, arr) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="theme-surface2 theme-border" style={{ padding: '0.4rem 0.85rem', borderRadius: '4px', color: 'var(--c-primary)' }}>
                      {step}
                    </span>
                    {idx < arr.length - 1 && <span style={{ color: 'var(--c-muted)', fontWeight: 'bold' }}>→</span>}
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.5rem', color: 'var(--c-primary)', marginBottom: '1.5rem' }}>
              Screen Map by Cluster
            </h3>
          </ScrollReveal>

          {/* 6 Cluster Grid Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Entry & Access',
                desc: 'Splash · Onboarding (2 to 3 screens) · Login / Signup, setting the first impression of trust.',
                badge: 'Access',
              },
              {
                title: 'Core Experience',
                desc: 'Home · Services listing · Service detail, the heart of the app.',
                badge: 'Core',
              },
              {
                title: 'Booking Flow',
                desc: 'Date & time · Address & notes · Care recipient · Summary · Payment · Confirmation.',
                badge: 'Flow',
              },
              {
                title: 'Key Differentiators',
                desc: 'Emergency booking · Live tracking · Care dashboard (activity timeline) · Care circle (family view), the screens that make Silvalet stand out.',
                badge: 'Differentiators',
                highlight: true,
              },
              {
                title: 'Post-Experience',
                desc: 'Rating & feedback · Booking history · Rebook · Ticket raising.',
                badge: 'Post-Care',
              },
              {
                title: 'Supporting',
                desc: 'Profile · Settings · Help / support.',
                badge: 'Support',
              },
            ].map((c, idx) => (
              <ScrollReveal key={idx} delay={0.1 + idx * 0.05}>
                <div
                  className={c.highlight ? 'theme-surface2 theme-border' : 'theme-surface theme-border'}
                  style={{
                    borderRadius: '8px',
                    padding: '1.75rem',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: 'var(--c-primary)' }}>
                        {c.title}
                      </h4>
                      <span style={{ fontSize: '0.625rem', fontWeight: 600, color: 'var(--c-muted)', border: '1px solid var(--c-border)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>
                        {c.badge}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--c-muted)', lineHeight: 1.6 }}>{c.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>


        {/* ── SECTION 07: PRIMARY FLOW WITH FIGMA / PROTOTYPE EMBED SPACE ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto', borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem', marginBottom: '2.5rem' }}>
              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: 'var(--c-muted)' }}>07</span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--c-primary)' }}>
                Prototype
              </h2>
            </div>
          </ScrollReveal>

          {/* Figma Prototype Embed Container */}
          <div className="w-full mb-16">
            {/* Prototype Embed Container with Viewport Controls & Toolbar */}
            <div>
              <div
                className="theme-surface theme-border"
                style={{
                  borderRadius: '12px',
                  padding: '1.5rem',
                  minHeight: '560px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                {/* Prototype Header Toolbar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--c-border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22c55e' }} />
                    <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--c-primary)', letterSpacing: '0.05em' }}>
                      INTERACTIVE PROTOTYPE
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    {/* Viewport Height Selector */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', background: 'var(--c-surface2)', padding: '0.2rem 0.5rem', borderRadius: '6px', border: '1px solid var(--c-border)' }}>
                      <span style={{ fontSize: '0.6875rem', color: 'var(--c-muted)', fontWeight: 600 }}>HEIGHT:</span>
                      {['520px', '600px', '750px', '900px'].map((h) => (
                        <button
                          key={h}
                          onClick={() => setViewportHeight(h)}
                          style={{
                            background: viewportHeight === h ? 'var(--c-primary)' : 'transparent',
                            color: viewportHeight === h ? 'var(--c-bg)' : 'var(--c-primary)',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '0.2rem 0.45rem',
                            fontSize: '0.6875rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          {h}
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => setShowInputBar(!showInputBar)}
                      style={{
                        background: 'var(--c-surface2)',
                        color: 'var(--c-primary)',
                        border: '1px solid var(--c-border)',
                        borderRadius: '6px',
                        padding: '0.35rem 0.75rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {showInputBar ? 'Hide Link Input' : '🔗 Paste Custom Link'}
                    </button>

                    {customPrototypeUrl && (
                      <a
                        href={
                          customPrototypeUrl.includes('url=')
                            ? decodeURIComponent(customPrototypeUrl.split('url=')[1])
                            : customPrototypeUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          background: 'var(--c-pill-bg)',
                          color: 'var(--c-pill-fg)',
                          borderRadius: '6px',
                          padding: '0.35rem 0.75rem',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          textDecoration: 'none',
                        }}
                      >
                        Open Fullscreen ↗
                      </a>
                    )}
                  </div>
                </div>

                {/* Optional Live Link Input Bar for User */}
                {showInputBar && (
                  <form onSubmit={handleApplyUrl} style={{ display: 'flex', gap: '0.5rem', background: 'var(--c-surface2)', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--c-border)' }}>
                    <input
                      type="text"
                      placeholder="Paste your Figma prototype URL or iframe embed URL here..."
                      value={inputUrl}
                      onChange={(e) => setInputUrl(e.target.value)}
                      style={{
                        flex: 1,
                        background: 'var(--c-bg)',
                        color: 'var(--c-primary)',
                        border: '1px solid var(--c-border)',
                        borderRadius: '4px',
                        padding: '0.4rem 0.75rem',
                        fontSize: '0.8rem',
                        outline: 'none',
                      }}
                    />
                    <button
                      type="submit"
                      style={{
                        background: 'var(--c-primary)',
                        color: 'var(--c-bg)',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '0.4rem 1rem',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                    >
                      Embed Link
                    </button>
                  </form>
                )}

                {/* Embed Iframe Viewport Container */}
                {/* 📐 TO CHANGE PROTOTYPE VIEWPORT DIMENSIONS IN CODE: Change width / height below */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: viewportHeight, // ⬅️ Controlled by viewportHeight state or DEFAULT_VIEWPORT_HEIGHT
                    borderRadius: '8px',
                    overflow: 'hidden',
                    background: '#000',
                    transition: 'height 0.3s ease',
                  }}
                >
                  {customPrototypeUrl ? (
                    <iframe
                      style={{ width: '100%', height: '100%', border: 'none', background: '#0d0d0d' }}
                      src={customPrototypeUrl}
                      allowFullScreen
                      title="Silvalet Figma Prototype Embed Viewport"
                    />
                  ) : (
                    <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ScreenPrototype stepIndex={activeStep} onStepChange={setActiveStep} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </section>


        {/* ── SECTION 08: EMERGENCY FLOW & NEXT STEPS ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto', borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem', marginBottom: '2.5rem' }}>
              <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: 'var(--c-muted)' }}>08</span>
              <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--c-primary)' }}>
                Emergency Flow & Next Steps
              </h2>
            </div>
          </ScrollReveal>

          {/* Emergency Flow Box */}
          <ScrollReveal delay={0.1}>
            <div
              className="theme-surface2 theme-border"
              style={{
                borderRadius: '8px',
                padding: '2.25rem',
                marginBottom: '3.5rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <span style={{ background: 'var(--c-primary)', color: 'var(--c-bg)', fontSize: '0.6875rem', fontWeight: 700, padding: '0.2rem 0.6rem', borderRadius: '4px', textTransform: 'uppercase' }}>
                  FUTURE SCOPE
                </span>
                <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.5rem', color: 'var(--c-primary)' }}>
                  Emergency Flow
                </h3>
              </div>
              <p style={{ fontSize: '1.05rem', color: 'var(--c-muted)', lineHeight: 1.7 }}>
                A one-tap escape hatch from the primary flow for genuine urgency: <strong style={{ color: 'var(--c-primary)' }}>Home → Emergency Button → Auto-assign caregiver → Confirm → Track</strong>. Same live-tracking pattern as a standard booking, entered from a single button instead of a multi-step form.
              </p>
            </div>
          </ScrollReveal>



          {/* Concluding Hero Statement Banner */}
          <ScrollReveal delay={0.25}>
            <div
              className="theme-surface2 theme-border"
              style={{
                borderRadius: '8px',
                padding: '3rem 2.5rem',
                textAlign: 'center',
              }}
            >
              <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(1.35rem, 3vw, 2.2rem)', color: 'var(--c-primary)', lineHeight: 1.4, maxWidth: '900px', margin: '0 auto 1.5rem auto' }}>
                Silvalet's real product isn't the booking flow: it's the confidence that someone you trust is with the person you love. Every screen decision traced back to that.
              </p>
              <p style={{ fontSize: '0.8125rem', fontWeight: 600, letterSpacing: '0.18em', color: 'var(--c-muted)', textTransform: 'uppercase' }}>
                SILVALET UX CASE STUDY: CONCLUSION
              </p>
            </div>
          </ScrollReveal>
        </section>


        {/* ── VISUAL MOCKUP GALLERY & FIGMA CTA ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto', borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '2rem', color: 'var(--c-primary)', marginBottom: '2rem' }}>
              Visual Interface Gallery
            </h3>
          </ScrollReveal>

          <div className="flex flex-col gap-12 mb-16">
            {['/images/Silvalet 1.png', '/images/Silvalet 2.png'].map((img, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="theme-surface theme-border" style={{ borderRadius: '8px', overflow: 'hidden' }}>
                  <img
                    src={img}
                    alt={`Silvalet UI Design Showcase ${i + 1}`}
                    style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Figma Design File Call-to-action */}
          <ScrollReveal>
            <div style={{ display: 'flex', justifyContent: 'center', margin: '3rem 0' }}>
              <a
                href="https://www.figma.com/design/5RQ8W7qZOl6NyHw6pvNLGi/Silvalet?node-id=62-5070&t=YLaeXHHqk38vOoby-1"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  background: 'var(--c-pill-bg)',
                  color: 'var(--c-pill-fg)',
                  borderRadius: '999px',
                  padding: '1rem 2.25rem',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>View Full Figma Design System</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </div>
          </ScrollReveal>
        </section>


        {/* ── NEXT PROJECTS SECTION ── */}
        <section className="px-5 md:px-12 section-spacing" style={{ maxWidth: '1240px', margin: '0 auto', borderTop: '1px solid var(--c-border)' }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '2.5rem' }}>
            Next Projects
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nextProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>
      </article>
    </PageTransition>
  );
}


/* ── 📱 INTERACTIVE MOBILE SCREEN PROTOTYPE COMPONENT ── */
function ScreenPrototype({ stepIndex, onStepChange }) {
  return (
    <div
      style={{
        width: '275px',
        height: '510px',
        background: '#0d0e0f',
        borderRadius: '34px',
        border: '4px solid var(--c-primary)',
        boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'Inter, sans-serif',
        color: '#f0ece4',
        userSelect: 'none',
      }}
    >
      {/* Top Notch / Dynamic Island */}
      <div
        style={{
          position: 'absolute',
          top: '8px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '75px',
          height: '16px',
          background: '#000000',
          borderRadius: '10px',
          zIndex: 30,
        }}
      />

      {/* Top Status Bar */}
      <div
        style={{
          height: '34px',
          padding: '8px 18px 0',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          fontSize: '0.65rem',
          fontWeight: 600,
          color: 'rgba(240,236,228,0.7)',
          zIndex: 20,
        }}
      >
        <span>9:41</span>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          <span>5G</span>
          <div style={{ width: '14px', height: '8px', border: '1px solid rgba(240,236,228,0.7)', borderRadius: '2px', padding: '1px' }}>
            <div style={{ width: '100%', height: '100%', background: '#22c55e' }} />
          </div>
        </div>
      </div>

      {/* Dynamic Screen Content */}
      <div style={{ flex: 1, padding: '12px 14px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={stepIndex}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.22 }}
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            {/* STEP 0: SPLASH */}
            {stepIndex === 0 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '1rem' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '18px', background: 'linear-gradient(135deg, #1f4f42 0%, #0d2922 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem', border: '1px solid rgba(255,255,255,0.15)' }}>
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#7bbca7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21a9 9 0 0 0 9-9c0-4.97-4.03-9-9-9s-9 4.03-9 9a9 9 0 0 0 9 9z"/>
                    <path d="M12 7v5l3 3"/>
                  </svg>
                </div>
                <h4 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.75rem', color: '#f0ece4', marginBottom: '0.2rem' }}>Silvalet</h4>
                <p style={{ fontSize: '0.7rem', color: '#a09c95', fontStyle: 'italic', marginBottom: '2.5rem' }}>"Care you can rely on."</p>
                
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: '2px solid rgba(255,255,255,0.15)', borderTopColor: '#7bbca7', animation: 'spin 1s linear infinite' }} />
              </div>
            )}

            {/* STEP 1: ONBOARDING */}
            {stepIndex === 1 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ background: '#161819', borderRadius: '12px', padding: '1.25rem 1rem', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center' }}>
                  <div style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>🛡️</div>
                  <h5 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f0ece4', marginBottom: '0.35rem' }}>Trusted Elderly Care</h5>
                  <p style={{ fontSize: '0.68rem', color: '#999', lineHeight: 1.4 }}>Verified hospital bystanders and daily home assistance tailored to your schedule.</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginBottom: '0.85rem' }}>
                    <span style={{ width: '16px', height: '4px', borderRadius: '2px', background: '#7bbca7' }} />
                    <span style={{ width: '4px', height: '4px', borderRadius: '2px', background: '#444' }} />
                    <span style={{ width: '4px', height: '4px', borderRadius: '2px', background: '#444' }} />
                  </div>
                  <button onClick={() => onStepChange(2)} style={{ width: '100%', background: '#7bbca7', color: '#091c18', border: 'none', borderRadius: '8px', padding: '0.55rem', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}>
                    Get Started →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: LOGIN / SIGNUP */}
            {stepIndex === 2 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#f0ece4' }}>Sign In to Silvalet</h5>
                <div style={{ background: '#161819', padding: '0.55rem 0.75rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <span style={{ fontSize: '0.55rem', color: '#777', uppercase: 'true' }}>MOBILE NUMBER</span>
                  <p style={{ fontSize: '0.72rem', color: '#ccc' }}>+91 98765 43210</p>
                </div>
                <button onClick={() => onStepChange(3)} style={{ background: '#7bbca7', color: '#091c18', border: 'none', borderRadius: '6px', padding: '0.55rem', fontSize: '0.72rem', fontWeight: 700, cursor: 'pointer' }}>
                  Send OTP
                </button>
                <div style={{ textAlign: 'center', fontSize: '0.6rem', color: '#666', marginBlock: '0.2rem' }}>or continue with</div>
                <div style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', padding: '0.5rem', borderRadius: '6px', fontSize: '0.68rem', textAlign: 'center', color: '#ddd' }}>
                  Google Account
                </div>
              </div>
            )}

            {/* STEP 3: HOME DASHBOARD */}
            {stepIndex === 3 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '0.6rem', color: '#888' }}>Good Morning</span>
                    <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f0ece4' }}>Arjun Nair</h5>
                  </div>
                  <span style={{ width: '26px', height: '26px', borderRadius: '50%', background: '#7bbca7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', color: '#000', fontWeight: 700 }}>A</span>
                </div>
                {/* Emergency Red Action */}
                <div style={{ background: 'linear-gradient(135deg, #421818 0%, #290f0f 100%)', border: '1px solid #732d2d', borderRadius: '8px', padding: '0.65rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#ff9999' }}>EMERGENCY HELP</p>
                    <p style={{ fontSize: '0.58rem', color: '#cca3a3' }}>1-tap immediate bystander auto-assign</p>
                  </div>
                  <span style={{ background: '#ef4444', color: '#fff', fontSize: '0.58rem', padding: '0.2rem 0.5rem', borderRadius: '4px', fontWeight: 700 }}>1-Tap</span>
                </div>
                {/* Quick Services */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  <div onClick={() => onStepChange(4)} style={{ background: '#161819', padding: '0.6rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)', cursor: 'pointer' }}>
                    <p style={{ fontSize: '0.85rem' }}>🏥</p>
                    <p style={{ fontSize: '0.68rem', fontWeight: 600, color: '#eee' }}>Hospital Bystander</p>
                  </div>
                  <div style={{ background: '#161819', padding: '0.6rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' }}>
                    <p style={{ fontSize: '0.85rem' }}>🏠</p>
                    <p style={{ fontSize: '0.68rem', fontWeight: 600, color: '#eee' }}>Home Bystander</p>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: SELECT SERVICE DETAIL */}
            {stepIndex === 4 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f0ece4' }}>Hospital Bystander</h5>
                <p style={{ fontSize: '0.62rem', color: '#888' }}>Dedicated attendant for inpatient & outpatient care.</p>
                <div style={{ background: '#161819', padding: '0.65rem', borderRadius: '6px', border: '1px solid #7bbca7' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#f0ece4' }}>24-Hour Shift</span>
                    <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#7bbca7' }}>$45 / day</span>
                  </div>
                  <p style={{ fontSize: '0.58rem', color: '#aaa', marginTop: '0.2rem' }}>Includes food, bathing, movement & doctor logs.</p>
                </div>
                <button onClick={() => onStepChange(5)} style={{ background: '#7bbca7', color: '#091c18', border: 'none', borderRadius: '6px', padding: '0.55rem', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer', marginTop: 'auto' }}>
                  Select Date & Time →
                </button>
              </div>
            )}

            {/* STEP 5: DATE TIME ADDRESS */}
            {stepIndex === 5 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f0ece4' }}>Schedule & Recipient</h5>
                <div style={{ background: '#161819', padding: '0.55rem', borderRadius: '6px' }}>
                  <span style={{ fontSize: '0.55rem', color: '#777' }}>DATE & TIME SLOT</span>
                  <p style={{ fontSize: '0.68rem', color: '#fff', fontWeight: 600 }}>Aug 18, 2026 · 09:00 AM</p>
                </div>
                <div style={{ background: '#161819', padding: '0.55rem', borderRadius: '6px' }}>
                  <span style={{ fontSize: '0.55rem', color: '#777' }}>CARE RECIPIENT</span>
                  <p style={{ fontSize: '0.68rem', color: '#fff', fontWeight: 600 }}>Raghavan Nair (Father, 72)</p>
                </div>
                <div style={{ background: '#161819', padding: '0.55rem', borderRadius: '6px' }}>
                  <span style={{ fontSize: '0.55rem', color: '#777' }}>LOCATION</span>
                  <p style={{ fontSize: '0.68rem', color: '#fff' }}>City Hospital, Ward 4B</p>
                </div>
                <button onClick={() => onStepChange(6)} style={{ background: '#7bbca7', color: '#091c18', border: 'none', borderRadius: '6px', padding: '0.55rem', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer', marginTop: 'auto' }}>
                  Proceed to Payment →
                </button>
              </div>
            )}

            {/* STEP 6: PAYMENT & CONFIRMATION */}
            {stepIndex === 6 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <span style={{ fontSize: '0.55rem', color: '#22c55e', fontWeight: 700 }}>BOOKING #SIL-98241</span>
                <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f0ece4' }}>Caregiver Matched</h5>
                <div style={{ background: '#161819', padding: '0.65rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                  <span style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#334155', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>👩‍⚕️</span>
                  <div>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#fff' }}>Priya M.</p>
                    <p style={{ fontSize: '0.58rem', color: '#22c55e' }}>✔ Background Verified · ★ 4.9</p>
                  </div>
                </div>
                <button onClick={() => onStepChange(7)} style={{ background: '#7bbca7', color: '#091c18', border: 'none', borderRadius: '6px', padding: '0.55rem', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer', marginTop: 'auto' }}>
                  Track Live Status →
                </button>
              </div>
            )}

            {/* STEP 7: LIVE TRACKING */}
            {stepIndex === 7 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.6rem', color: '#7bbca7', fontWeight: 700 }}>● LIVE STATUS</span>
                  <span style={{ fontSize: '0.55rem', color: '#aaa' }}>10:30 AM</span>
                </div>
                <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f0ece4' }}>Service Started</h5>
                <div style={{ background: '#091c18', border: '1px solid #1c4b3f', padding: '0.55rem', borderRadius: '6px' }}>
                  <p style={{ fontSize: '0.62rem', color: '#7bbca7', fontWeight: 700 }}>Caregiver Checked In</p>
                  <p style={{ fontSize: '0.58rem', color: '#ccc' }}>Priya M. arrived at Ward 4B</p>
                </div>
                <div style={{ display: 'flex', gap: '0.4rem', marginTop: '0.3rem' }}>
                  <button style={{ flex: 1, background: '#161819', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.45rem', borderRadius: '4px', fontSize: '0.62rem' }}>📞 Call</button>
                  <button style={{ flex: 1, background: '#161819', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '0.45rem', borderRadius: '4px', fontSize: '0.62rem' }}>💬 WhatsApp</button>
                </div>
                <button onClick={() => onStepChange(8)} style={{ background: '#7bbca7', color: '#091c18', border: 'none', borderRadius: '6px', padding: '0.5rem', fontSize: '0.65rem', fontWeight: 700, cursor: 'pointer', marginTop: 'auto' }}>
                  Post-Service Feedback →
                </button>
              </div>
            )}

            {/* STEP 8: POST-SERVICE */}
            {stepIndex === 8 && (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.55rem', textAlign: 'center' }}>
                <h5 style={{ fontSize: '0.9rem', fontWeight: 700, color: '#f0ece4' }}>How was the care?</h5>
                <p style={{ fontSize: '0.62rem', color: '#888' }}>Rate your experience with Priya M.</p>
                <div style={{ fontSize: '1.2rem', letterSpacing: '4px', color: '#f59e0b', marginBlock: '0.2rem' }}>★ ★ ★ ★ ★</div>
                <div style={{ background: '#161819', padding: '0.55rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p style={{ fontSize: '0.58rem', color: '#aaa', textAlign: 'left' }}>"Priya was prompt, caring, and kept me updated every hour."</p>
                </div>
                <button style={{ background: '#7bbca7', color: '#091c18', border: 'none', borderRadius: '6px', padding: '0.55rem', fontSize: '0.68rem', fontWeight: 700, cursor: 'pointer', marginTop: 'auto' }}>
                  Rebook Service
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Bar indicator */}
      <div style={{ height: '14px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: '85px', height: '3px', background: 'rgba(240,236,228,0.3)', borderRadius: '2px' }} />
      </div>
    </div>
  );
}
