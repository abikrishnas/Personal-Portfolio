import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { ScrollOpacityText } from '../components/PortfolioChrome';
import { useCardParallax } from '../hooks/useCardParallax';
import { projects } from '../data/projects';
import { posters } from '../data/posters';
import { useTheme } from '../context/ThemeContext';

const FILTERS = ['All', 'Products Design', 'Graphic Arts'];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxPosterIndex, setLightboxPosterIndex] = useState(null);
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme('light');
  }, [setTheme]);

  const uiItems = projects;
  const posterItems = posters;

  const openLightbox = (posterObj) => {
    const idx = posters.findIndex((p) => p.id === posterObj.id);
    if (idx !== -1) setLightboxPosterIndex(idx);
  };

  const closeLightbox = () => setLightboxPosterIndex(null);

  const nextPoster = (e) => {
    if (e) e.stopPropagation();
    setLightboxPosterIndex((prev) => (prev + 1) % posters.length);
  };

  const prevPoster = (e) => {
    if (e) e.stopPropagation();
    setLightboxPosterIndex((prev) => (prev - 1 + posters.length) % posters.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxPosterIndex === null) return;
      if (e.key === 'ArrowRight') {
        setLightboxPosterIndex((prev) => (prev + 1) % posters.length);
      } else if (e.key === 'ArrowLeft') {
        setLightboxPosterIndex((prev) => (prev - 1 + posters.length) % posters.length);
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPosterIndex]);

  return (
    <PageTransition>
      <div
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-12 sm:pt-[136px] lg:pt-[204px]"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        {/* ── HEADER ── */}
        <section aria-label="Works overview">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-[9px] items-start"
          >
            <div className="flex h-[40px] items-center py-[6px]">
              <p className="text-[14px] sm:text-[18px] lg:text-[20.912px] leading-normal text-[#313131] whitespace-pre">
                {'ABIKRISHNA S  |  WORKS'}
              </p>
            </div>

            <h1
              className="font-medium text-[#313131] text-[clamp(2.1rem,6.12vw,5.51rem)] leading-[1.15]"
              style={{ fontFamily: 'var(--font-notch)' }}
            >
              Selected <span className="text-[#ff0000]">Works</span>.
            </h1>

            <ScrollOpacityText
              text="A combined showcase of user interfaces, product systems, and graphic arts crafted for real-world products and events."
              className="mt-2 text-[16px] sm:text-[20px] lg:text-[25px] leading-[1.5] text-[#313131] max-w-[780px]"
            />
          </motion.div>

          {/* ── FILTER PILLS ── */}
          <div className="mt-8 sm:mt-10 md:mt-14 flex flex-wrap gap-2 sm:gap-3" role="tablist" aria-label="Filter works">
            {FILTERS.map((f) => {
              const isActive = activeFilter === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-cursor-label={`Filter · ${f}`}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3.5 py-2.5 sm:px-5 rounded-[6px] text-[12.5px] sm:text-[14px] md:text-[16px] font-medium uppercase tracking-wide border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2 ${
                    isActive
                      ? 'bg-[#ff0000] text-white border-[#ff0000]'
                      : 'bg-white text-[#313131] border-[#848484]/35 hover:border-[#313131]'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </section>

        {/* ── SECTIONS ── */}
        <div className="mt-10 sm:mt-12 md:mt-16 flex flex-col gap-12 sm:gap-16 md:gap-24">
          {(activeFilter === 'All' || activeFilter === 'Products Design') && (
            <section aria-labelledby="ui-works-heading">
              <div className="flex items-baseline justify-between gap-4 pb-4 mb-6 sm:mb-8 border-b border-[#848484]/25">
                <h2
                  id="ui-works-heading"
                  className="font-medium text-[26px] sm:text-[32px] md:text-[42px] leading-tight text-[#313131]"
                  style={{ fontFamily: 'var(--font-notch)' }}
                >
                  Products <span className="text-[#ff0000]">Design</span>
                </h2>
                <span className="text-[12px] sm:text-[13px] md:text-[15px] text-[#848484] uppercase tracking-wider shrink-0">
                  {uiItems.length} Projects
                </span>
              </div>

              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {uiItems.map((item, i) => (
                    <motion.div
                      key={`ui-${item.id}`}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: i * 0.04 }}
                      className="h-full"
                    >
                      <UserInterfaceCard project={item} index={i} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </section>
          )}

          {(activeFilter === 'All' || activeFilter === 'Graphic Arts') && (
            <section aria-labelledby="graphic-works-heading">
              <div className="flex items-baseline justify-between gap-4 pb-4 mb-6 sm:mb-8 border-b border-[#848484]/25">
                <h2
                  id="graphic-works-heading"
                  className="font-medium text-[26px] sm:text-[32px] md:text-[42px] leading-tight text-[#313131]"
                  style={{ fontFamily: 'var(--font-notch)' }}
                >
                  Graphic <span className="text-[#ff0000]">Arts</span>
                </h2>
                <span className="text-[12px] sm:text-[13px] md:text-[15px] text-[#848484] uppercase tracking-wider shrink-0">
                  {posterItems.length} Artworks
                </span>
              </div>

              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
              >
                <AnimatePresence mode="popLayout">
                  {posterItems.map((item, i) => (
                    <motion.div
                      key={`poster-${item.id}`}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: i * 0.03 }}
                    >
                      <DesignPosterCard poster={item} index={i} onClick={() => openLightbox(item)} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </section>
          )}
        </div>
      </div>

      {/* ── LIGHTBOX POPUP ── */}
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
    </PageTransition>
  );
}

function UserInterfaceCard({ project, index = 0 }) {
  const [hovered, setHovered] = useState(false);
  const {
    cardRef,
    enableParallax,
    enableHover,
    cardY,
    mediaY,
    rotateX,
    rotateY,
    mediaShiftX,
    mediaShiftY,
    handleMouseMove,
    handleMouseLeave,
  } = useCardParallax({ index, mediaRange: 18, tiltMax: 3.5, enableColumnStagger: true });

  const serviceTags = project.services
    ? project.services.split(',').map((s) => s.trim().replace(/\.$/, ''))
    : [];

  const involvementTags = [
    ...(project.Engagement ? [project.Engagement] : []),
    ...serviceTags,
  ].slice(0, 4);

  const targetUrl = project.figmaUrl || project.externalUrl || '#';
  const actionLabel = project.figmaUrl ? 'View Design' : 'Visit Site';

  return (
    <a
      ref={cardRef}
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="card"
      data-cursor-label={`${project.title} ↗`}
      className="block no-underline h-full rounded-[15px] focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
      onMouseEnter={enableHover ? () => setHovered(true) : undefined}
      onMouseMove={enableParallax ? handleMouseMove : undefined}
      onMouseLeave={
        enableHover || enableParallax
          ? () => {
              setHovered(false);
              handleMouseLeave();
            }
          : undefined
      }
    >
      <motion.div
        style={enableParallax ? { perspective: 1000, rotateX, rotateY, y: cardY } : undefined}
        className={`h-full flex flex-col justify-between rounded-[15px] overflow-hidden border bg-white transition-colors duration-300 lg:will-change-transform ${
          enableHover && hovered
            ? 'border-[#313131] shadow-[0_18px_40px_rgba(0,0,0,0.08)]'
            : 'border-[#848484]/25'
        }`}
      >
        <div className="relative overflow-hidden pb-[62%] w-full bg-white">
          <motion.div
            style={enableParallax ? { y: mediaY } : undefined}
            className="absolute inset-0"
          >
            <motion.img
              src={project.image}
              alt={project.title}
              loading="lazy"
              decoding="async"
              style={enableParallax ? { x: mediaShiftX, y: mediaShiftY } : undefined}
              className="w-full h-full object-cover block lg:will-change-transform"
              animate={enableParallax ? { scale: hovered ? 1.13 : 1.09 } : { scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-[4px] text-[11px] font-medium uppercase tracking-wider text-[#313131] border border-[#848484]/20 z-[2]">
            UI / UX
          </span>
        </div>

        <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between gap-4 sm:gap-5">
          <div>
            <div className="flex items-center gap-2.5 text-[12px] uppercase tracking-wide text-[#848484] mb-2">
              <span>{project.category}</span>
              <img src="/images/home/dot-red.svg" alt="" className="w-[6px] h-[6px] shrink-0" />
              <span className="tabular-nums">{project.year}</span>
            </div>

            <h3
              className="font-medium text-[21px] sm:text-[24px] leading-snug text-[#313131] mb-2"
              style={{ fontFamily: 'var(--font-notch)' }}
            >
              {project.title}
            </h3>

            <p className="text-[15px] text-[#555555] leading-relaxed line-clamp-2">
              {project.description}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-1.5">
              {involvementTags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-[4px] ${
                    idx === 0
                      ? 'bg-[#313131] text-white'
                      : 'bg-white text-[#313131] border border-[#848484]/25'
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-3 border-t border-[#848484]/20 flex items-center justify-between">
              <span
                className={`text-[14px] font-medium transition-colors ${
                  enableHover && hovered ? 'text-[#ff0000]' : 'text-[#313131]'
                }`}
              >
                {actionLabel}
              </span>
              <span className="text-[14px] text-[#313131]">↗</span>
            </div>
          </div>
        </div>
      </motion.div>
    </a>
  );
}

function DesignPosterCard({ poster, index = 0, onClick }) {
  const [hovered, setHovered] = useState(false);
  const {
    cardRef,
    enableParallax,
    enableHover,
    cardY,
    mediaY,
    rotateX,
    rotateY,
    mediaShiftX,
    mediaShiftY,
    handleMouseMove,
    handleMouseLeave,
  } = useCardParallax({ index, mediaRange: 18, tiltMax: 3.5, enableColumnStagger: true });

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onClick}
      data-cursor="view"
      data-cursor-label={`${poster.title} · Inspect`}
      className="block w-full text-left cursor-pointer bg-transparent border-0 p-0 rounded-[15px] focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
      onMouseEnter={enableHover ? () => setHovered(true) : undefined}
      onMouseMove={enableParallax ? handleMouseMove : undefined}
      onMouseLeave={
        enableHover || enableParallax
          ? () => {
              setHovered(false);
              handleMouseLeave();
            }
          : undefined
      }
    >
      <motion.div
        style={enableParallax ? { perspective: 1000, rotateX, rotateY, y: cardY } : undefined}
        className={`rounded-[15px] overflow-hidden border transition-colors duration-300 bg-white lg:will-change-transform ${
          enableHover && hovered
            ? 'border-[#313131] shadow-[0_18px_40px_rgba(0,0,0,0.1)]'
            : 'border-[#848484]/25'
        }`}
      >
        <div className="relative w-full pb-[125%] overflow-hidden">
          <motion.div
            style={enableParallax ? { y: mediaY } : undefined}
            className="absolute inset-0"
          >
            <motion.img
              src={poster.image}
              alt={poster.title}
              loading="lazy"
              decoding="async"
              style={enableParallax ? { x: mediaShiftX, y: mediaShiftY } : undefined}
              className="w-full h-full object-cover block lg:will-change-transform"
              animate={enableParallax ? { scale: hovered ? 1.13 : 1.09 } : { scale: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
          <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-[4px] text-[11px] font-medium uppercase tracking-wider text-[#313131] border border-[#848484]/20 z-[2]">
            Poster
          </span>
        </div>

        <div className="p-4 flex items-baseline justify-between gap-3 bg-white">
          <h3
            className="font-medium text-[18px] text-[#313131] leading-snug"
            style={{ fontFamily: 'var(--font-notch)' }}
          >
            {poster.title}
          </h3>
          <span className="text-[12px] text-[#848484] shrink-0">
            {poster.category} · {poster.year}
          </span>
        </div>
      </motion.div>
    </button>
  );
}

function PosterLightboxModal({ index, onClose, onNext, onPrev }) {
  const poster = posters[index];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={poster.title}
      className="fixed inset-0 z-[100] bg-[#141414]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto"
      style={{ fontFamily: 'var(--font-satoshi)' }}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-[6px] bg-white/10 hover:bg-[#ff0000] border border-white/20 text-white text-lg flex items-center justify-center cursor-pointer transition-colors z-[110]"
      >
        ✕
      </button>

      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous poster"
        className="hidden md:flex absolute left-6 w-12 h-12 rounded-[6px] bg-white/10 hover:bg-[#ff0000] border border-white/20 text-white text-xl items-center justify-center cursor-pointer transition-colors z-[110]"
      >
        ←
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label="Next poster"
        className="hidden md:flex absolute right-6 w-12 h-12 rounded-[6px] bg-white/10 hover:bg-[#ff0000] border border-white/20 text-white text-xl items-center justify-center cursor-pointer transition-colors z-[110]"
      >
        →
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1050px] my-auto pt-12 md:pt-0 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8"
      >
        <div
          onClick={onNext}
          className="flex-1 flex justify-center items-center max-h-[55vh] sm:max-h-[68vh] md:max-h-[75vh] cursor-pointer"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={poster.id}
              src={poster.image}
              alt={poster.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="max-h-[52vh] sm:max-h-[65vh] md:max-h-[70vh] max-w-full aspect-[4/5] object-contain rounded-[10px] shadow-2xl border border-white/15"
            />
          </AnimatePresence>
        </div>

        <div className="flex-1 flex flex-col justify-center text-white max-w-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="text-[12px] font-medium uppercase tracking-wider px-3 py-1 rounded-[4px] bg-[#ff0000] text-white">
                  {poster.category}
                </span>
                <span className="text-[12px] font-medium uppercase tracking-wider px-3 py-1 rounded-[4px] bg-white/10 border border-white/20 text-white/80">
                  {poster.year}
                </span>
              </div>

              <h2
                className="font-medium text-[clamp(2rem,3.5vw,3rem)] leading-tight mb-3 text-white"
                style={{ fontFamily: 'var(--font-notch)' }}
              >
                {poster.title}
              </h2>

              <p className="text-[15px] leading-relaxed text-white/70">
                Graphic artwork showcased in 1080×1350 format.
              </p>

              <div className="mt-6 flex md:hidden gap-3">
                <button
                  type="button"
                  onClick={onPrev}
                  className="px-4 py-2.5 min-h-[44px] rounded-[6px] bg-white/10 border border-white/20 text-white text-sm cursor-pointer"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="px-4 py-2.5 min-h-[44px] rounded-[6px] bg-white/10 border border-white/20 text-white text-sm cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
