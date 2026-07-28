import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import { ScrollAnimatedHeading } from '../components/AnimatedHeading';
import { articles } from '../data/articles';

export default function Writing() {

  return (
    <PageTransition>
      <div className="page-container">
        {/* ── PAGE HEADER ── */}
        <div className="hero-spacing" style={{ borderBottom: '1px solid rgba(240,236,228,0.08)' }}>
          <ScrollAnimatedHeading
            text={['My Findings']}
            tag="h1"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: 'clamp(2.25rem, 7vw, 6rem)',
              color: '#f0ece4',
              lineHeight: 1.05,
              marginBottom: '1.5rem',
            }}
          />
          <ScrollReveal delay={0.1}>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1.0625rem', color: '#8a8680', maxWidth: '480px', lineHeight: 1.7 }}>
              Thoughts on design, development, and the craft of building things.
            </p>
          </ScrollReveal>
        </div>

        {/* ── ARTICLE GRID ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.25rem',
            paddingBottom: '5rem',
            paddingTop: '2.5rem',
          }}
        >
          {articles.map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      </div>
    </PageTransition>
  );
}

function ArticleCard({ article, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.05 }}
    >
      <Link
        to={`/writing/${article.slug}`}
        style={{ display: 'block', textDecoration: 'none' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <div
          style={{
            borderRadius: '2px',
            overflow: 'hidden',
            border: '1px solid rgba(240,236,228,0.09)',
            background: '#111111',
          }}
        >
          {/* Cover image — full width, 62% aspect ratio */}
          <div style={{ position: 'relative', overflow: 'hidden', paddingBottom: '62%' }}>
            <motion.img
              src={article.image}
              alt={article.title}
              style={{
                position: 'absolute',
                top: 0, left: 0,
                width: '100%', height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
              animate={{ scale: hovered ? 1.04 : 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Meta */}
          <motion.div
            style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
            animate={{ y: hovered ? -3 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <p style={{
              fontFamily: 'DM Serif Display, serif',
              fontSize: '1.125rem',
              color: '#f0ece4',
              lineHeight: 1.3,
            }}>
              {article.title}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '0.6875rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: '#8a8680',
                border: '1px solid rgba(240,236,228,0.12)',
                borderRadius: '999px',
                padding: '0.25rem 0.75rem',
              }}>
                {article.category}
              </span>
              <span style={{ fontFamily: 'Courier New, monospace', fontSize: '0.7rem', color: '#8a8680', letterSpacing: '0.04em' }}>
                {article.date}
              </span>
            </div>
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
}
