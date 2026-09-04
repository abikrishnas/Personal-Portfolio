import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import MarqueeDivider from '../components/MarqueeDivider';
import ScrollReveal from '../components/ScrollReveal';
import AnimatedHeading from '../components/AnimatedHeading';
import { useTheme } from '../context/ThemeContext';

// ── Skills & Tools Data ──────────────────────────────────────────────────
const SKILLS = [
  { id: '01', name: 'Problem Solving', tag: 'Strategy & Logic' },
  { id: '02', name: 'Visual Design', tag: 'UI & Craft' },
  { id: '03', name: 'Story Telling', tag: 'User Engagement' },
  { id: '04', name: 'Gamification', tag: 'Interaction Design' },
  { id: '05', name: 'User Research', tag: 'UX & Discovery' },
  { id: '06', name: 'User Testing', tag: 'Validation' },
  { id: '07', name: 'Responsive design', tag: 'Layout Systems' },
  { id: '08', name: 'Design System', tag: 'Architecture & Tokens' },
  { id: '09', name: 'CRM Dashboards', tag: 'Enterprise UI' },
];

const TOOLS = [
  { name: 'Figma', category: 'UI & Prototyping', level: 'Advanced Level', levelType: 'Advanced', dots: 4 },
  { name: 'Photoshop', category: 'Image Editing & Graphic', level: 'Advanced Level', levelType: 'Advanced', dots: 4 },
  { name: 'Illustrator', category: 'Vector & Branding', level: 'Advanced Level', levelType: 'Advanced', dots: 4 },
  { name: 'Google Stitch', category: 'Low Fid UI, Reference UI', level: 'Advanced Level', levelType: 'Advanced', dots: 4 },
  { name: 'Notion', category: 'Productivity & Docs', level: 'Intermediate', levelType: 'Intermediate', dots: 3 },
  { name: 'Claude MCP', category: 'AI Workflows', level: 'Intermediate', levelType: 'Intermediate', dots: 3 },
  { name: 'Antigravity', category: 'Agentic Automation', level: 'Intermediate', levelType: 'Intermediate', dots: 3 },
];

// ── TOOL ICON VECTOR COMPONENT ───────────────────────────────────────────
function ToolIcon({ name }) {
  if (name === 'Figma') {
    return (
      <svg width="20" height="20" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
        <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
        <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
        <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
        <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
      </svg>
    );
  }

  if (name === 'Photoshop') {
    return (
      <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="7" fill="#001E36"/>
        <path d="M7 10h4.5c2.2 0 3.8 1.2 3.8 3.2 0 2.1-1.6 3.3-3.8 3.3H9.5V22H7V10zm2.5 2v2.5h1.8c1 0 1.6-.5 1.6-1.3 0-.7-.6-1.2-1.6-1.2H9.5zM17.2 18.6c.7.5 1.7.8 2.6.8.9 0 1.4-.4 1.4-.9 0-.6-.6-.8-1.8-1.2-1.7-.5-2.7-1.2-2.7-2.7 0-1.8 1.5-2.8 3.6-2.8 1.2 0 2.2.3 2.9.7l-.6 1.8c-.6-.4-1.4-.6-2.3-.6-.8 0-1.3.3-1.3.8 0 .5.5.8 1.7 1.1 1.8.5 2.8 1.2 2.8 2.8 0 1.9-1.5 2.9-3.9 2.9-1.2 0-2.5-.4-3.2-.9l.6-1.8z" fill="#31A8FF"/>
      </svg>
    );
  }

  if (name === 'Illustrator') {
    return (
      <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="7" fill="#330000"/>
        <path d="M12.5 10L7.5 22h2.5l1.1-2.8h4.8l1.1 2.8h2.5L14.5 10h-2zm.2 2.7l1.7 4.5h-3.4l1.7-4.5zM20.5 13.5v8.5h2.5v-8.5h-2.5zm1.2-3.5c-.8 0-1.5.7-1.5 1.5s.7 1.5 1.5 1.5 1.5-.7 1.5-1.5-.7-1.5-1.5-1.5z" fill="#FF9A00"/>
      </svg>
    );
  }

  if (name === 'Google Stitch') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L14.85 9.15L22 12L14.85 14.85L12 22L9.15 14.85L2 12L9.15 9.15L12 2Z" fill="url(#google-stitch-grad)" />
        <defs>
          <linearGradient id="google-stitch-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="33%" stopColor="#EA4335" />
            <stop offset="66%" stopColor="#FBBC05" />
            <stop offset="100%" stopColor="#34A853" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (name === 'Notion') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.459 4.208c.746.606 1.026.56 2.424.466l11.454-.7c.326 0 .047-.326-.047-.42L16.48 1.83c-.466-.466-.98-.792-2.144-.7L3.48 1.83c-.42.047-.56.28-.42.606l1.399 1.772zm.7 3.356v14.161c0 .746.42 1.026 1.166.98l13.6-1.12c.513-.046.746-.42.746-.932V6.444c0-.513-.233-.746-.7-.7L6.42 6.818c-.7.047-1.26.28-1.26.746zm11.782 12.39L10.3 12.378v7.411H8.201V9.533h2.379l6.574 7.505V9.533h2.144v10.421h-2.355z" fill="var(--c-primary)" />
      </svg>
    );
  }

  if (name === 'Claude MCP') {
    return (
      <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="32" height="32" rx="7" fill="#D96B43"/>
        <path d="M16 5.5c.4 0 .7.3.7.7v3.2l2-2.5c.3-.4.8-.4 1.2-.2.4.3.4.8.2 1.2l-2.5 3.3 3.1-1.3c.4-.2 1 0 1.2.4.2.4 0 1-.4 1.2l-3.7 1.5 3.9.7c.4.1.8.5.7 1-.1.4-.5.8-1 .7l-4.2-.7 3.5 2.3c.4.3.5.8.3 1.3-.3.4-.8.5-1.3.3l-3.9-2.6 1.8 3.8c.2.4 0 1-.4 1.2-.4.2-1 0-1.2-.4l-1.9-4-.8 4.1c-.1.4-.5.8-1 .7-.4-.1-.8-.5-.7-1l.8-4.3-2.7 3.3c-.3.4-.8.4-1.2.2-.4-.3-.4-.8-.2-1.2l3-3.7-4 .8c-.4.1-.9-.2-1-.6-.1-.4.2-.9.6-1l4.2-.8-4-2c-.4-.2-.6-.8-.4-1.2.2-.4.8-.6 1.2-.4l4.2 2.1-2.7-3.2c-.3-.4-.2-.9.2-1.2.4-.3.9-.2 1.2.2l2.9 3.4.7-4.1c.1-.4.5-.8 1-.7z" fill="#FFF6F0"/>
      </svg>
    );
  }

  if (name === 'Antigravity') {
    return (
      <svg width="24" height="24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="antigravity-arch-grad" x1="10%" y1="90%" x2="80%" y2="10%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="30%" stopColor="#3B82F6" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="70%" stopColor="#EAB308" />
            <stop offset="85%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#EF4444" />
          </linearGradient>
        </defs>
        <path
          d="M 15 82 C 24 66 33 40 43 24 C 46.5 18 53.5 18 57 24 C 67 40 76 66 85 82 C 87.5 86 82.5 90 78 85 C 70 76 60 54 50 54 C 40 54 30 76 22 85 C 17.5 90 12.5 86 15 82 Z"
          fill="url(#antigravity-arch-grad)"
        />
      </svg>
    );
  }

  return null;
}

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
  {
    id: 4,
    quote: "Abi doesn’t start with screens; he starts by understanding the problem. He explores the right solution first and then designs an experience that truly solves it.",
    name: "Sachin Raj",
    role: "Program Manager, µLearn Foundation",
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

// ── MODERN SKILLS COMPONENT ──────────────────────────────────────────────
function SkillsDisplay() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '1.25rem',
      }}
    >
      {SKILLS.map((skill, index) => (
        <motion.div
          key={skill.name}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: index * 0.04 }}
          whileHover={{ y: -4, transition: { duration: 0.2 } }}
          className="theme-surface theme-border"
          style={{
            borderRadius: '8px',
            borderWidth: '1px',
            borderStyle: 'solid',
            padding: '1.5rem 1.75rem',
            position: 'relative',
            overflow: 'hidden',
            transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--c-primary)';
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.06)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--c-border)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.875rem' }}>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.6875rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                color: 'var(--c-muted)',
              }}
            >
              {skill.id}
            </span>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.625rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--c-primary)',
                background: 'rgba(150, 150, 150, 0.1)',
                padding: '0.2rem 0.55rem',
                borderRadius: '999px',
                border: '1px solid var(--c-border)',
              }}
            >
              {skill.tag}
            </span>
          </div>
          <h3
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '1.125rem',
              fontWeight: 600,
              color: 'var(--c-primary)',
              lineHeight: 1.3,
            }}
          >
            {skill.name}
          </h3>
        </motion.div>
      ))}
    </div>
  );
}

// ── FRESH MODERN TOOLS COMPONENT ─────────────────────────────────────────
function ToolsDisplay() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '1.25rem',
      }}
    >
      {TOOLS.map((tool, index) => {
        const isAdvanced = tool.levelType === 'Advanced';
        return (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="theme-surface theme-border"
            style={{
              borderRadius: '10px',
              borderWidth: '1px',
              borderStyle: 'solid',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              overflow: 'hidden',
              transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--c-primary)';
              e.currentTarget.style.boxShadow = '0 12px 28px rgba(0,0,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--c-border)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            {/* Top Row: Icon + Name + Category */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '10px',
                  background: isAdvanced ? 'rgba(79, 166, 168, 0.12)' : 'rgba(150, 150, 150, 0.12)',
                  border: '1px solid var(--c-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <ToolIcon name={tool.name} />
              </div>
              <div style={{ flexGrow: 1 }}>
                <h3
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '1.125rem',
                    fontWeight: 600,
                    color: 'var(--c-primary)',
                    lineHeight: 1.25,
                  }}
                >
                  {tool.name}
                </h3>
                <p
                  style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.75rem',
                    color: 'var(--c-muted)',
                    marginTop: '0.2rem',
                  }}
                >
                  {tool.category}
                </p>
              </div>
            </div>

            {/* Bottom Row: Level Pill + Multi-Dot Level Indicator */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--c-border)' }}>
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.6875rem',
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  padding: '0.25rem 0.65rem',
                  borderRadius: '999px',
                  background: isAdvanced ? 'rgba(79, 166, 168, 0.14)' : 'rgba(150, 150, 150, 0.14)',
                  color: isAdvanced ? '#2F6F6C' : 'var(--c-muted)',
                  border: isAdvanced ? '1px solid rgba(79, 166, 168, 0.3)' : '1px solid var(--c-border)',
                }}
              >
                {tool.level}
              </span>

              {/* Minimal Dot Level Gauge */}
              <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
                {[1, 2, 3, 4].map((dot) => (
                  <div
                    key={dot}
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: dot <= tool.dots
                        ? (isAdvanced ? 'var(--c-primary)' : 'var(--c-muted)')
                        : 'var(--c-border)',
                      transition: 'all 0.3s ease',
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        );
      })}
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
        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '1.5rem', transition: 'color 0.45s ease' }}>
          What people say
        </p>
      </ScrollReveal>

      <div style={{ position: 'relative', minHeight: '140px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ maxWidth: '750px' }}>
              <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(1.25rem, 2.5vw, 1.625rem)', color: 'var(--c-primary)', lineHeight: 1.55, marginBottom: '1.25rem', fontStyle: 'italic', transition: 'color 0.45s ease' }}>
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
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.25rem' }}>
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
          minHeight: '82vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'relative',
          paddingTop: '6rem',
          paddingBottom: '2.5rem',
        }}
      >
        {/* Status label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.75rem' }}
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
            marginBottom: '1.5rem',
            letterSpacing: '-0.01em',
            transition: 'color 0.45s ease',
          }}
        />

        {/* Sub text */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.5 }}
          style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', maxWidth: '520px', lineHeight: 1.7, transition: 'color 0.45s ease', marginBottom: '2rem' }}
        >
          Crafting digital products, user interfaces, and human-centered experiences where every detail is considered and nothing is accidental.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.5rem', zIndex: 10 }}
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
          style={{ position: 'absolute', bottom: '1.5rem', left: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}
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
        <section className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-12 md:gap-20 pb-10 md:pb-16" style={{ alignItems: 'start', borderBottom: '1px solid var(--c-border)' }}>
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
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.1875rem', color: 'var(--c-primary)', lineHeight: 1.8, marginBottom: '1.25rem', fontWeight: 400 }}>
                I enjoy solving problems through design by creating user-friendly experiences, meaningful visuals, and effective digital solutions. With experience in UI/UX design, I focus on understanding challenges, finding creative solutions, and delivering work that creates real impact.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                I’m always curious, open to new ideas, and driven to make every project better through thoughtful design, visual craft, and collaboration.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', lineHeight: 1.8, marginBottom: '2rem' }}>
                I work best as a bridge between disciplines, comfortable in Figma and in a code editor, able to speak to both designers and engineers with equal fluency. I believe this hybrid perspective leads to better outcomes.
              </p>
            </ScrollReveal>

            {/* Details strip */}
            <ScrollReveal delay={0.2}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
                {[
                  { label: 'Based in', value: 'Trivandrum, IN' },
                  { label: 'Experience', value: '1 Year 3 Months Professional Experience' },
                ].map(({ label, value }) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBlock: '0.85rem', borderBottom: '1px solid var(--c-border)' }}>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--c-muted)' }}>{label}</p>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.9375rem', color: 'var(--c-primary)' }}>{value}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* ── TESTIMONIALS SECTION ── */}
        <div style={{ borderBottom: '1px solid var(--c-border)', transition: 'border-color 0.45s ease' }}>
          <TestimonialCarousel />
        </div>

        {/* ── ADDITIONAL ACTIVITIES SECTION ── */}
        <section className="section-spacing">
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '2rem', textAlign: 'center' }}>
              Additional Activities & Impact
            </p>
          </ScrollReveal>
          
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem 1.5rem',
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
                      width: '100px',
                      height: '100px',
                      background: 'linear-gradient(135deg, #DC2626 0%, #B91C1C 100%)',
                      borderRadius: act.blobShape,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 1.25rem auto',
                      boxShadow: '0 10px 25px rgba(220, 38, 38, 0.35)',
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
                      marginBottom: '0.3rem',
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

        {/* ── SKILLS SECTION ── */}
        <section ref={darkTriggerRef} className="section-spacing" style={{ borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '0.5rem' }}>
              Core Capabilities
            </p>
            <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--c-primary)', marginBottom: '1.75rem' }}>
              Skills
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <SkillsDisplay />
          </ScrollReveal>
        </section>

        {/* ── TOOLS SECTION ── */}
        <section className="section-spacing" style={{ borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '0.5rem' }}>
              Software & Technologies
            </p>
            <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--c-primary)', marginBottom: '1.75rem' }}>
              Tools
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <ToolsDisplay />
          </ScrollReveal>
        </section>

        {/* ── WORK EXPERIENCE TIMELINE ── */}
        <section className="section-spacing" style={{ borderTop: '1px solid var(--c-border)' }}>
          <ScrollReveal>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '2rem' }}>
              Work Experience
            </p>
          </ScrollReveal>
          <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '1px solid var(--c-border)' }}>
            {experience.map((exp, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div style={{ marginBottom: '2.5rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '-2.375rem', top: '0.4rem', width: '8px', height: '8px', borderRadius: '50%', background: 'var(--c-border)', border: '1px solid var(--c-muted)' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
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
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '2rem' }}>
              Education
            </p>
          </ScrollReveal>
          <div style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '1px solid var(--c-border)' }}>
            {education.map((edu, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div style={{ marginBottom: '1.75rem', position: 'relative' }}>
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
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)', marginBottom: '1.25rem', transition: 'color 0.45s ease' }}>
            Let's collaborate
          </p>
        </ScrollReveal>
        <div style={{ marginBottom: '1.25rem' }}>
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
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', marginBottom: '1.75rem', transition: 'color 0.45s ease' }}>
            Let's make something great together.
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
