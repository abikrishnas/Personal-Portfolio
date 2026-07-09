import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { ScrollAnimatedHeading } from '../components/AnimatedHeading';
import { posters } from '../data/posters';
import { useTheme } from '../context/ThemeContext';

export default function Posters() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const { setTheme } = useTheme();

  // Dark gallery vibe for posters showcase
  useEffect(() => {
    setTheme('dark');
  }, [setTheme]);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextPoster = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % posters.length);
  };

  const prevPoster = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + posters.length) % posters.length);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % posters.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + posters.length) % posters.length);
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  return (
    <PageTransition>
      <div className="page-container">
        {/* ── PAGE HEADER ── */}
        <div className="hero-spacing" style={{ borderBottom: '1px solid var(--c-border)' }}>
          <ScrollAnimatedHeading
            text={['Designs']}
            tag="h1"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.25rem, 7vw, 6rem)',
              color: 'var(--c-primary)',
              lineHeight: 1.05,
              marginBottom: '1.75rem',
            }}
          />
          <ScrollReveal delay={0.15}>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: 'var(--c-muted)', maxWidth: '550px', lineHeight: 1.7, marginBottom: '2rem' }}>
              A curated space showcasing graphic art, typographic layouts, and visual experiments sized in 1080×1350 ratio.
            </p>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--c-muted)' }}>
              {posters.length} Designs Featured
            </p>
          </ScrollReveal>
        </div>

        {/* ── POSTERS GRID ── */}
        <motion.div
          layout
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '2rem',
            paddingBottom: '8rem',
            paddingTop: '3rem',
          }}
        >
          <AnimatePresence mode="popLayout">
            {posters.map((poster, idx) => (
              <motion.div
                key={poster.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: idx * 0.05 }}
              >
                <PosterCard
                  poster={poster}
                  onClick={() => openLightbox(idx)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ── LIGHTBOX MODAL ── */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            index={lightboxIndex}
            onClose={closeLightbox}
            onNext={nextPoster}
            onPrev={prevPoster}
          />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}

function PosterCard({ poster, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      data-cursor="view"
      style={{
        display: 'block',
        textDecoration: 'none',
        cursor: 'pointer',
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
          boxShadow: hovered ? '0 16px 40px rgba(0,0,0,0.6)' : '0 8px 24px rgba(0,0,0,0.3)',
          transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
        }}
      >
        {/* Aspect Ratio 1080x1350 is 4:5 -> 125% padding bottom */}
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

          {/* Hover Overlay */}
          <motion.div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(12,12,12,0.92) 0%, rgba(12,12,12,0.4) 60%, rgba(12,12,12,0) 100%)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: '2rem 1.5rem',
              opacity: 0,
              pointerEvents: 'none',
            }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.p
              style={{
                fontFamily: 'DM Serif Display, serif',
                fontSize: '1.5rem',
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
                color: 'rgba(240,236,228,0.6)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
              animate={{ y: hovered ? 0 : 15 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>{poster.category}</span>
              <span>{poster.year}</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Fallback layout for mobile/no-hover environments: Title below card */}
      <div style={{ marginTop: '0.85rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '0 2px' }}>
        <h3 style={{ fontFamily: 'DM Serif Display, serif', fontSize: '1.0625rem', color: 'var(--c-primary)', fontWeight: 400 }}>
          {poster.title}
        </h3>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'var(--c-muted)', letterSpacing: '0.04em' }}>
          {poster.category}
        </span>
      </div>
    </div>
  );
}

function Lightbox({ index, onClose, onNext, onPrev }) {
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
        background: 'rgba(10, 10, 10, 0.98)',
        backdropFilter: 'blur(15px)',
        WebkitBackdropFilter: 'blur(15px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        style={{
          position: 'absolute',
          top: '2rem',
          right: '2rem',
          background: 'none',
          border: 'none',
          color: 'rgba(240, 236, 228, 0.5)',
          fontSize: '2rem',
          cursor: 'pointer',
          padding: '0.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'color 0.2s, transform 0.2s',
          zIndex: 110,
        }}
        onMouseEnter={e => {
          e.currentTarget.style.color = '#f0ece4';
          e.currentTarget.style.transform = 'rotate(90deg)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.color = 'rgba(240, 236, 228, 0.5)';
          e.currentTarget.style.transform = 'rotate(0deg)';
        }}
      >
        ✕
      </button>

      {/* Navigation Arrows */}
      <button
        onClick={onPrev}
        className="hidden md:flex"
        style={{
          position: 'absolute',
          left: '2rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          color: '#f0ece4',
          width: '54px',
          height: '54px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.25rem',
          cursor: 'pointer',
          transition: 'background 0.2s, opacity 0.2s',
          zIndex: 110,
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
      >
        ←
      </button>
      
      <button
        onClick={onNext}
        className="hidden md:flex"
        style={{
          position: 'absolute',
          right: '2rem',
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(255,255,255,0.08)',
          color: '#f0ece4',
          width: '54px',
          height: '54px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.25rem',
          cursor: 'pointer',
          transition: 'background 0.2s, opacity 0.2s',
          zIndex: 110,
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
      >
        →
      </button>

      {/* Main Content Area */}
      <div
        onClick={e => e.stopPropagation()} // Prevent closing when clicking content
        style={{
          width: '100%',
          maxWidth: '1100px',
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '2.5rem',
          alignItems: 'center',
          justifyContent: 'center',
          marginTop: '2rem',
        }}
      >
        {/* On Desktop: 2-column detail split. On Mobile: stacked. */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '2rem',
          }}
          className="md:flex-row md:items-stretch"
        >
          {/* Poster Image Container */}
          <div
            onClick={onNext}
            style={{
              flex: '1 1 50%',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              maxHeight: '70vh',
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
                  maxHeight: '65vh',
                  maxWidth: '100%',
                  aspectRatio: '4 / 5',
                  objectFit: 'contain',
                  borderRadius: '4px',
                  boxShadow: '0 24px 70px rgba(0,0,0,0.85)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              />
            </AnimatePresence>
          </div>

          {/* Poster Details Info */}
          <div
            style={{
              flex: '1 1 50%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              color: '#f0ece4',
              padding: '1rem',
              maxWidth: '450px',
            }}
            className="md:pl-6"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={poster.id}
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.6875rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'rgba(240,236,228,0.5)',
                    border: '1px solid rgba(240,236,228,0.2)',
                    padding: '0.25rem 0.625rem',
                    borderRadius: '999px',
                  }}>
                    {poster.category}
                  </span>
                  <span style={{
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '0.75rem',
                    color: 'rgba(240,236,228,0.5)',
                  }}>
                    {poster.year}
                  </span>
                </div>

                <h2 style={{
                  fontFamily: 'DM Serif Display, serif',
                  fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                  lineHeight: 1.15,
                  marginBottom: '1.5rem',
                }}>
                  {poster.title}
                </h2>

                <p style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.9375rem',
                  lineHeight: 1.75,
                  color: 'rgba(240,236,228,0.7)',
                  fontWeight: 300,
                }}>
                  {poster.description}
                </p>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
