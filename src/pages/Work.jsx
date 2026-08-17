import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { ScrollAnimatedHeading } from '../components/AnimatedHeading';
import { projects } from '../data/projects';
import { posters } from '../data/posters';
import { articles } from '../data/articles';
import { useTheme } from '../context/ThemeContext';

const FILTERS = ['All', 'Case Study', 'User Interfaces', 'Graphic Arts'];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxPosterIndex, setLightboxPosterIndex] = useState(null);
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme('light');
  }, [setTheme]);

  const caseStudyItems = articles.map(a => ({ ...a, itemType: 'Case Study' }));
  const uiItems = projects.map(p => ({ ...p, itemType: 'User Interfaces' }));
  const posterItems = posters.map(p => ({ ...p, itemType: 'Graphic Arts' }));

  const openLightbox = (posterObj) => {
    const idx = posters.findIndex(p => p.id === posterObj.id);
    if (idx !== -1) setLightboxPosterIndex(idx);
  };

  const closeLightbox = () => {
    setLightboxPosterIndex(null);
  };

  const nextPoster = (e) => {
    if (e) e.stopPropagation();
    setLightboxPosterIndex(prev => (prev + 1) % posters.length);
  };

  const prevPoster = (e) => {
    if (e) e.stopPropagation();
    setLightboxPosterIndex(prev => (prev - 1 + posters.length) % posters.length);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxPosterIndex === null) return;
      if (e.key === 'ArrowRight') {
        setLightboxPosterIndex(prev => (prev + 1) % posters.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxPosterIndex(prev => (prev - 1 + posters.length) % posters.length);
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPosterIndex]);

  return (
    <PageTransition>
      <div className="page-container">
        {/* ── PAGE HEADER ── */}
        <div className="hero-spacing" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <ScrollAnimatedHeading
            text={['Works']}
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
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', maxWidth: '540px', lineHeight: 1.7, marginBottom: '2rem' }}>
              A combined showcase of UX & design case studies, user interfaces, and graphic arts.
            </p>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)' }}>
              {caseStudyItems.length + uiItems.length + posterItems.length} Total Works Featured
            </p>
          </ScrollReveal>
        </div>

        {/* ── FILTER TABS ── */}
        <ScrollReveal>
          <div style={{ display: 'flex', gap: '0.625rem', flexWrap: 'wrap', paddingTop: '2.5rem', paddingBottom: '3.5rem' }}>
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.75rem',
                  letterSpacing: '0.06em',
                  fontWeight: 500,
                  padding: '0.6rem 1.25rem',
                  borderRadius: '999px',
                  border: '1px solid',
                  borderColor: activeFilter === f ? 'var(--c-primary)' : 'var(--c-border)',
                  background: activeFilter === f ? 'var(--c-primary)' : 'transparent',
                  color: activeFilter === f ? 'var(--c-bg)' : 'var(--c-muted)',
                  transition: 'all 0.25s ease',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* ── SECTIONS DISPLAY ── */}
        <div style={{ paddingBottom: '6rem' }}>
          
          {/* 1. CASE STUDY FILTER */}
          {(activeFilter === 'All' || activeFilter === 'Case Study') && (
            <div style={{ marginBottom: '5rem' }}>
              <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem' }}>
                <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--c-primary)' }}>
                  Case Studies
                </h2>
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  {caseStudyItems.length} Featured Case Study
                </span>
              </div>
              <motion.div
                layout
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: '1.75rem',
                }}
              >
                <AnimatePresence mode="popLayout">
                  {caseStudyItems.map((item, i) => (
                    <motion.div
                      key={`cs-${item.id}`}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
                    >
                      <CaseStudyCard article={item} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          )}

          {/* 2. USER INTERFACES */}
          {(activeFilter === 'All' || activeFilter === 'User Interfaces') && (
            <div style={{ marginBottom: activeFilter === 'All' ? '5rem' : '0' }}>
              {activeFilter === 'All' && (
                <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem' }}>
                  <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--c-primary)' }}>
                    User Interfaces
                  </h2>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {uiItems.length} Projects
                  </span>
                </div>
              )}
              <motion.div
                layout
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '1.75rem',
                }}
              >
                <AnimatePresence mode="popLayout">
                  {uiItems.map((item, i) => (
                    <motion.div
                      key={`ui-${item.id}`}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
                    >
                      <UserInterfaceCard project={item} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          )}

          {/* 3. GRAPHIC ARTS */}
          {(activeFilter === 'All' || activeFilter === 'Graphic Arts') && (
            <div>
              {activeFilter === 'All' && (
                <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--c-border)', paddingBottom: '1rem' }}>
                  <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', color: 'var(--c-primary)' }}>
                    Graphic Arts
                  </h2>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    {posterItems.length} Graphic Arts
                  </span>
                </div>
              )}
              <motion.div
                layout
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '1.75rem',
                }}
              >
                <AnimatePresence mode="popLayout">
                  {posterItems.map((item, i) => (
                    <motion.div
                      key={`poster-${item.id}`}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
                    >
                      <DesignPosterCard poster={item} onClick={() => openLightbox(item)} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          )}

        </div>
      </div>

      {/* ── LIGHTBOX POPUP FOR DESIGNS ── */}
      <AnimatePresence>
        {lightboxPosterIndex !== null && (
          <PosterLightboxModal
            index={lightboxPosterIndex}
            onClose={closeLightbox}
            onNext={nextPoster}
            onPrev={prevPoster}
          />
        )}
      </AnimatePresence>

      {/* ── BOTTOM CTA ── */}
      <div style={{ borderTop: '1px solid var(--c-border)', padding: '6rem 2.5rem', textAlign: 'center' }}>
        <ScrollReveal>
          <h2 style={{ fontFamily: 'DM Serif Display, serif', fontSize: 'clamp(2rem, 4vw, 3.5rem)', color: 'var(--c-primary)', marginBottom: '1.5rem' }}>
            Let's build something together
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
            Get a Quote
          </Link>
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}

{/* ── 1. CASE STUDY CARD COMPONENT (PROJECT NAME & SUB HEADING ONLY) ── */}
function CaseStudyCard({ article }) {
  const [hovered, setHovered] = useState(false);
  const isComing = article.isComingSoon || article.slug === 'releasing-soon';
  const targetLink = article.link || (article.id === 1 ? '/case-study/silvalet' : `/writing/${article.slug}`);

  return (
    <Link
      to={targetLink}
      data-cursor="card"
      style={{ display: 'block', textDecoration: 'none', height: '100%' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="theme-surface theme-border"
        style={{
          borderRadius: '4px',
          overflow: 'hidden',
          borderWidth: '1px',
          borderStyle: 'solid',
          padding: '2rem 1.75rem',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transition: 'all 0.3s ease',
          borderColor: hovered ? 'var(--c-primary)' : 'var(--c-border)',
          boxShadow: hovered ? '0 12px 30px rgba(0,0,0,0.08)' : 'none',
          transform: hovered ? 'translateY(-3px)' : 'none',
        }}
      >
        <div>
          {/* Top Label */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <span
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.6875rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                fontWeight: 600,
                color: 'var(--c-primary)',
                background: 'rgba(150, 150, 150, 0.1)',
                padding: '0.25rem 0.625rem',
                borderRadius: '999px',
                border: '1px solid var(--c-border)',
              }}
            >
              Case Study
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)' }}>
              {article.readTime || 'UX Research'}
            </span>
          </div>

          {/* Project Name (Title) */}
          <h3
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(1.35rem, 2vw, 1.65rem)',
              color: 'var(--c-primary)',
              lineHeight: 1.25,
              marginBottom: '1rem',
              transition: 'color 0.2s ease',
            }}
          >
            {article.title}
          </h3>

          {/* Sub Heading (Excerpt Only) */}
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
        <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.8125rem',
              fontWeight: 500,
              color: hovered ? 'var(--c-primary)' : 'var(--c-muted)',
              transition: 'color 0.2s ease',
              letterSpacing: '0.03em',
            }}
          >
            {isComing ? 'Releasing Soon →' : 'Read Case Study →'}
          </span>
        </div>
      </div>
    </Link>
  );
}

{/* ── 2. USER INTERFACES CARD COMPONENT ── */}
function UserInterfaceCard({ project }) {
  const [hovered, setHovered] = useState(false);

  const serviceTags = project.services
    ? project.services.split(',').map(s => s.trim().replace(/\.$/, ''))
    : [];
  
  const involvementTags = [
    ...(project.Engagement ? [project.Engagement] : []),
    ...serviceTags,
  ].slice(0, 4);

  return (
    <Link
      to={`/ui-ux/${project.slug}`}
      data-cursor="card"
      style={{ display: 'block', textDecoration: 'none', height: '100%' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="theme-surface theme-border"
        style={{
          borderRadius: '4px',
          overflow: 'hidden',
          borderWidth: '1px',
          borderStyle: 'solid',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
          boxShadow: hovered ? '0 12px 30px rgba(0,0,0,0.12)' : 'none',
        }}
      >
        {/* Thumbnail Image Area */}
        <div style={{ position: 'relative', overflow: 'hidden', paddingBottom: '62%', width: '100%' }}>
          <motion.img
            src={project.image}
            alt={project.title}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
          <div
            style={{
              position: 'absolute',
              top: '0.75rem',
              left: '0.75rem',
              background: 'rgba(12, 12, 12, 0.65)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              padding: '0.25rem 0.625rem',
              borderRadius: '999px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.625rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#f0ece4',
              border: '1px solid rgba(255, 255, 255, 0.15)',
            }}
          >
            User Interface
          </div>
        </div>

        {/* Info & Involvement Tags */}
        <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
              <p style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.25rem', color: 'var(--c-primary)', lineHeight: 1.2 }}>
                {project.title}
              </p>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)', fontVariantNumeric: 'tabular-nums' }}>
                {project.year}
              </span>
            </div>
            
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.8125rem', color: 'var(--c-muted)', marginBottom: '1rem', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {project.description}
            </p>
          </div>

          {/* Involvement Tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem', marginTop: '0.5rem' }}>
            {involvementTags.map((tag, idx) => (
              <span
                key={idx}
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.6875rem',
                  fontWeight: 500,
                  padding: '0.25rem 0.625rem',
                  borderRadius: '999px',
                  background: idx === 0 ? 'var(--c-primary)' : 'rgba(150, 150, 150, 0.1)',
                  color: idx === 0 ? 'var(--c-bg)' : 'var(--c-primary)',
                  letterSpacing: '0.02em',
                  border: idx === 0 ? 'none' : '1px solid var(--c-border)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

{/* ── 3. DESIGNS (POSTER) CARD COMPONENT ── */}
function DesignPosterCard({ poster, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      data-cursor="view"
      style={{
        display: 'block',
        textDecoration: 'none',
        cursor: 'pointer',
        height: '100%',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="theme-surface theme-border"
        style={{
          borderRadius: '4px',
          overflow: 'hidden',
          borderWidth: '1px',
          borderStyle: 'solid',
          position: 'relative',
          background: 'rgba(255, 255, 255, 0.02)',
          boxShadow: hovered ? '0 16px 40px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.05)',
          transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
        }}
      >
        <div style={{ position: 'relative', width: '100%', paddingBottom: '125%', overflow: 'hidden' }}>
          <motion.img
            src={poster.image}
            alt={poster.title}
            style={{
              position: 'absolute',
              top: 0, left: 0,
              width: '100%', height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />

          <div
            style={{
              position: 'absolute',
              top: '0.75rem',
              left: '0.75rem',
              background: 'rgba(12, 12, 12, 0.65)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              padding: '0.25rem 0.625rem',
              borderRadius: '999px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '0.625rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#f0ece4',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              zIndex: 2,
            }}
          >
            Design
          </div>

          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(12,12,12,0.92) 0%, rgba(12,12,12,0.4) 60%, rgba(12,12,12,0) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '1.5rem',
              opacity: 0,
              pointerEvents: 'none',
            }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.p
              style={{
                fontFamily: 'DM Serif Display, serif',
                fontSize: '1.35rem',
                color: '#f0ece4',
                marginBottom: '0.25rem',
              }}
              animate={{ y: hovered ? 0 : 10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {poster.title}
            </motion.p>
            <motion.div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.75rem',
                color: 'rgba(240,236,228,0.7)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
              animate={{ y: hovered ? 0 : 15 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <span style={{ background: 'rgba(255,255,255,0.15)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                {poster.category}
              </span>
              <span>{poster.year}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '0 2px' }}>
        <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.0625rem', color: 'var(--c-primary)', fontWeight: 400 }}>
          {poster.title}
        </h3>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)', letterSpacing: '0.04em' }}>
          {poster.category} ({poster.year})
        </span>
      </div>
    </div>
  );
}

{/* ── 4. LIGHTBOX POPUP MODAL FOR POSTERS ── */}
function PosterLightboxModal({ index, onClose, onNext, onPrev }) {
  const poster = posters[index];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        background: 'rgba(10, 10, 10, 0.96)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <button
        onClick={onClose}
        aria-label="Close modal"
        style={{
          position: 'absolute',
          top: '2rem',
          right: '2rem',
          background: 'rgba(255, 255, 255, 0.05)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          borderRadius: '50%',
          width: '44px',
          height: '44px',
          color: '#f0ece4',
          fontSize: '1.25rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.2s',
          zIndex: 110,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
          e.currentTarget.style.transform = 'scale(1.08)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        ✕
      </button>

      <button
        onClick={onPrev}
        aria-label="Previous poster"
        className="hidden md:flex"
        style={{
          position: 'absolute',
          left: '2rem',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.15)',
          color: '#f0ece4',
          width: '54px',
          height: '54px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.25rem',
          cursor: 'pointer',
          transition: 'background 0.2s, transform 0.2s',
          zIndex: 110,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        ←
      </button>
      
      <button
        onClick={onNext}
        aria-label="Next poster"
        className="hidden md:flex"
        style={{
          position: 'absolute',
          right: '2rem',
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.15)',
          color: '#f0ece4',
          width: '54px',
          height: '54px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.25rem',
          cursor: 'pointer',
          transition: 'background 0.2s, transform 0.2s',
          zIndex: 110,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        →
      </button>

      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '1050px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem',
            width: '100%',
          }}
          className="md:flex-row md:items-center md:justify-center"
        >
          <div
            onClick={onNext}
            style={{
              flex: '1 1 55%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              maxHeight: '75vh',
              cursor: 'pointer',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={poster.id}
                src={poster.image}
                alt={poster.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                style={{
                  maxHeight: '70vh',
                  maxWidth: '100%',
                  aspectRatio: '4 / 5',
                  objectFit: 'contain',
                  borderRadius: '6px',
                  boxShadow: '0 25px 80px rgba(0,0,0,0.85)',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
              />
            </AnimatePresence>
          </div>

          <div
            style={{
              flex: '1 1 45%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              color: '#f0ece4',
              padding: '1rem',
              maxWidth: '420px',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={poster.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3, delay: 0.05 }}
              >
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: '#f0ece4',
                    background: 'rgba(255, 255, 255, 0.12)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '999px',
                  }}>
                    Style: {poster.category}
                  </span>
                  
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '0.06em',
                    color: 'rgba(240, 236, 228, 0.7)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    padding: '0.35rem 0.75rem',
                    borderRadius: '999px',
                  }}>
                    Year: {poster.year}
                  </span>
                </div>

                <h2 style={{
                  fontFamily: 'DM Serif Display, serif',
                  fontSize: 'clamp(2rem, 3.5vw, 3.25rem)',
                  lineHeight: 1.15,
                  marginBottom: '1rem',
                }}>
                  {poster.title}
                </h2>

                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.875rem',
                  lineHeight: 1.6,
                  color: 'rgba(240, 236, 228, 0.6)',
                }}>
                  Graphic artwork showcased in 1080×1350 format.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
