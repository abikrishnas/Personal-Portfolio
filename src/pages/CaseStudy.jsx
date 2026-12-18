import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { ScrollOpacityText } from '../components/PortfolioChrome';
import { articles } from '../data/articles';
import { useTheme } from '../context/ThemeContext';

export default function CaseStudy() {
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme('light');
  }, [setTheme]);

  return (
    <PageTransition>
      <div
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-12 sm:pt-[136px] lg:pt-[204px]"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        {/* ── HEADER ── */}
        <section aria-label="Case studies overview">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-[9px] items-start"
          >
            <div className="flex h-[40px] items-center py-[6px]">
              <p className="text-[14px] sm:text-[18px] lg:text-[20.912px] leading-normal text-[#313131] whitespace-pre">
                {'ABIKRISHNA S  |  CASE STUDY'}
              </p>
            </div>

            <h1
              className="font-medium text-[#313131] text-[clamp(2.1rem,6.12vw,5.51rem)] leading-[1.15]"
              style={{ fontFamily: 'var(--font-notch)' }}
            >
              Product <span className="text-[#ff0000]">Case</span> Studies.
            </h1>

            <ScrollOpacityText
              text="In-depth UX research, product design strategies, information architecture, and end-to-end problem solving."
              className="mt-2 text-[16px] sm:text-[20px] lg:text-[25px] leading-[1.5] text-[#313131] max-w-[780px]"
            />
          </motion.div>
        </section>

        {/* ── CASE STUDIES GRID ── */}
        <section aria-label="Case studies list" className="mt-10 sm:mt-14 md:mt-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {articles.map((item, i) => (
              <motion.div
                key={`cs-${item.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
                className="h-full"
              >
                <CaseStudyCard article={item} />
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

function CaseStudyCard({ article }) {
  const [hovered, setHovered] = useState(false);
  const canHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)').matches;
  const isComing = article.isComingSoon || article.slug === 'releasing-soon';
  const targetLink =
    article.link || (article.id === 1 ? '/case-study/silvalet' : `/writing/${article.slug}`);

  const cardInner = (
    <div
      className={`rounded-[15px] border p-7 sm:p-8 h-full flex flex-col justify-between transition-all duration-300 bg-white ${hovered && !isComing
          ? 'border-[#313131] -translate-y-1 shadow-[0_18px_40px_rgba(0,0,0,0.08)]'
          : 'border-[#848484]/25'
        }`}
    >
      <div>
        <div className="flex justify-between items-center gap-3 mb-6">
          <span className="text-[11px] font-medium uppercase tracking-wider px-3 py-1 rounded-[4px] bg-white border border-[#848484]/25 text-[#313131]">
            {article.category || 'UX Case Study'}
          </span>
          <span className="text-[13px] text-[#848484] flex items-center gap-2">
            <img src="/images/home/dot-red.svg" alt="" className="w-[6px] h-[6px] shrink-0" />
            <span>{article.readTime || 'UX Research'}</span>
          </span>
        </div>

        <h2
          className="font-medium text-[26px] md:text-[30px] text-[#313131] leading-snug mb-3"
          style={{ fontFamily: 'var(--font-notch)' }}
        >
          {article.title}
        </h2>

        <p className="text-[16px] text-[#555555] leading-[1.65]">{article.excerpt}</p>
      </div>

      <div className="mt-8 pt-4 border-t border-[#848484]/20 flex items-center justify-between">
        <span
          className={`text-[15px] font-medium transition-colors ${isComing ? 'text-[#848484]' : hovered ? 'text-[#ff0000]' : 'text-[#313131]'
            }`}
        >
          {isComing ? 'Releasing Soon' : 'Read Case Study'}
        </span>
        {!isComing && <span className="text-[15px] text-[#313131]">↗</span>}
      </div>
    </div>
  );

  if (isComing) {
    return (
      <div className="h-full cursor-default" data-cursor-label="Releasing Soon">
        {cardInner}
      </div>
    );
  }

  return (
    <Link
      to={targetLink}
      data-cursor="card"
      data-cursor-label={`${article.title} ↗`}
      className="block no-underline h-full rounded-[15px] focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
      onMouseEnter={() => {
        if (canHover()) setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
    >
      {cardInner}
    </Link>
  );
}
