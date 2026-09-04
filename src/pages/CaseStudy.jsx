import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { ScrollAnimatedHeading } from '../components/AnimatedHeading';
import { articles } from '../data/articles';
import { useTheme } from '../context/ThemeContext';

export default function CaseStudy() {
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme('light');
  }, [setTheme]);

  return (
    <PageTransition>
      <div className="page-container">
        {/* ── PAGE HEADER ── */}
        <div className="hero-spacing" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <ScrollAnimatedHeading
            text={['Case Studies']}
            tag="h1"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.5rem, 7vw, 6rem)',
              color: 'var(--c-primary)',
              lineHeight: 1.05,
              marginBottom: '1.75rem',
            }}
          />
          <ScrollReveal delay={0.15}>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '1.0625rem',
                color: 'var(--c-muted)',
                maxWidth: '540px',
                lineHeight: 1.7,
                marginBottom: '2rem',
              }}
            >
              In-depth UX research, product design strategies, and end-to-end case studies.
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--c-muted)',
              }}
            >
              {articles.length} Case Studies Featured
            </p>
          </ScrollReveal>
        </div>

        {/* ── CASE STUDIES GRID ── */}
        <div style={{ paddingVertical: '4rem', paddingBottom: '6rem', paddingTop: '3.5rem' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: '2rem',
            }}
          >
            {articles.map((item, i) => (
              <motion.div
                key={`cs-${item.id}`}
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              >
                <CaseStudyCard article={item} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM CTA ── */}
        <div style={{ borderTop: '1px solid var(--c-border)', padding: '6rem 2.5rem', textAlign: 'center' }}>
          <ScrollReveal>
            <h2
              style={{
                fontFamily: 'DM Serif Display, serif',
                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                color: 'var(--c-primary)',
                marginBottom: '1.5rem',
              }}
            >
              Have a project in mind?
            </h2>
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
              }}
            >
              Get in Touch
            </Link>
          </ScrollReveal>
        </div>
      </div>
    </PageTransition>
  );
}

function CaseStudyCard({ article }) {
  const [hovered, setHovered] = useState(false);
  const isComing = article.isComingSoon || article.slug === 'releasing-soon';
  const targetLink = article.link || (article.id === 1 ? '/case-study/silvalet' : `/writing/${article.slug}`);

  return (
    <Link
      to={isComing ? '#' : targetLink}
      data-cursor="card"
      style={{
        display: 'block',
        textDecoration: 'none',
        height: '100%',
        cursor: isComing ? 'default' : 'pointer',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={(e) => {
        if (isComing) e.preventDefault();
      }}
    >
      <div
        className="theme-surface theme-border"
        style={{
          borderRadius: '8px',
          overflow: 'hidden',
          borderWidth: '1px',
          borderStyle: 'solid',
          padding: '2.25rem 2rem',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transition: 'all 0.3s ease',
          borderColor: hovered && !isComing ? 'var(--c-primary)' : 'var(--c-border)',
          boxShadow: hovered && !isComing ? '0 16px 36px rgba(0,0,0,0.08)' : 'none',
          transform: hovered && !isComing ? 'translateY(-4px)' : 'none',
        }}
      >
        <div>
          {/* Top Label */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.6875rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                fontWeight: 600,
                color: 'var(--c-primary)',
                background: 'rgba(150, 150, 150, 0.1)',
                padding: '0.25rem 0.75rem',
                borderRadius: '999px',
                border: '1px solid var(--c-border)',
              }}
            >
              {article.category || 'UX Case Study'}
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)' }}>
              {article.readTime || 'UX Research'}
            </span>
          </div>

          {/* Project Name (Title) */}
          <h3
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(1.5rem, 2.2vw, 1.85rem)',
              color: 'var(--c-primary)',
              lineHeight: 1.25,
              marginBottom: '1rem',
              transition: 'color 0.2s ease',
            }}
          >
            {article.title}
          </h3>

          {/* Sub Heading (Excerpt) */}
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.9375rem',
              color: 'var(--c-muted)',
              lineHeight: 1.65,
              fontWeight: 400,
            }}
          >
            {article.excerpt}
          </p>
        </div>

        {/* Read Case Study Action Link */}
        <div style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8125rem',
              fontWeight: 600,
              color: isComing ? 'var(--c-muted)' : (hovered ? 'var(--c-primary)' : 'var(--c-muted)'),
              transition: 'color 0.2s ease',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            {isComing ? 'Releasing Soon' : 'Read Case Study →'}
          </span>
        </div>
      </div>
    </Link>
  );
}
