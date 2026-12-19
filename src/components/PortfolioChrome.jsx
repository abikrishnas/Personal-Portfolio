import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

const NAV_ITEMS = [
  { label: 'HOME', to: '/', match: (path) => path === '/' },
  {
    label: 'WORKS',
    to: '/works',
    match: (path) => path.startsWith('/works') || path.startsWith('/ui-ux'),
  },
  {
    label: 'CASE STUDY',
    to: '/case-study',
    match: (path) =>
      path.startsWith('/case-study') ||
      path === '/silvalet' ||
      path.startsWith('/writing'),
  },
  { label: 'RESUME', to: '/resume', match: (path) => path.startsWith('/resume') },
  { label: 'CONTACT', to: '/contact', match: (path) => path.startsWith('/contact') },
];

const FOOTER_PAGES = [
  { label: 'HOME', to: '/' },
  { label: 'WORKS', to: '/works' },
  { label: 'CASE STUDY', to: '/case-study' },
  { label: 'RESUME', to: '/resume' },
  { label: 'CONTACT', to: '/contact' },
];

const FOOTER_CONNECT = [
  { label: 'LINKEDIN', href: 'https://www.linkedin.com/in/abikrishna-s' },
  {
    label: 'EMAIL',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=abikrishna.prof@gmail.com',
  },
  { label: 'WHATSAPP', href: 'https://wa.me/918606313088' },
];

const CTA_WORDS = ['Design', 'Build', 'Ship'];

export function PortfolioNav() {
  const { pathname } = useLocation();

  return (
    <header className="fixed bottom-4 top-auto sm:bottom-auto sm:top-5 lg:top-[41px] left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none print:hidden">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto bg-white border border-[#ff0000] rounded-[10px] w-fit max-w-full sm:w-[464px] h-[48px] px-2 sm:px-[16px] flex items-center justify-center sm:justify-between gap-[3px] sm:gap-1 shadow-[0_8px_28px_rgba(0,0,0,0.08)] sm:shadow-[0_4px_24px_rgba(0,0,0,0.04)]"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = item.match ? item.match(pathname) : false;
          const baseClasses = item.active
            ? 'bg-[#ff0000] text-white rounded-[4px] px-1.5 py-1.5 sm:px-2.5 sm:py-1.5'
            : isActive
              ? 'bg-[#ff0000] text-white rounded-[4px] px-1.5 py-1.5 sm:px-2.5 sm:py-1.5'
              : 'text-[#313131] hover:text-[#ff0000] rounded-[4px] px-1.5 py-1.5 sm:px-2.5 sm:py-1.5 transition-colors duration-200';
          const textClasses =
            'inline-flex items-center font-medium text-[11.5px] min-[390px]:text-[12.5px] sm:text-[13.5px] leading-none whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2';

          if (item.href) {
            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label={`Go to ${item.label}`}
                className={`${baseClasses} ${textClasses} no-underline`}
              >
                {item.label}
              </a>
            );
          }

          return (
            <Link
              key={item.label}
              to={item.to}
              aria-current={isActive ? 'page' : undefined}
              data-cursor-label={`Go to ${item.label}`}
              className={`${baseClasses} ${textClasses} no-underline`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

export function RotatingCtaWord() {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % CTA_WORDS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  const word = CTA_WORDS[index];

  if (prefersReduced) {
    return <span>{word}</span>;
  }

  return (
    <span className="inline-block overflow-hidden align-bottom">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function PortfolioFooter() {
  return (
    <footer
      data-light-footer="true"
      className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[80px] pt-14 sm:pt-20 lg:pt-[117px] pb-24 sm:pb-12 md:pb-[66px] flex flex-col gap-7 md:gap-[37px] text-[#313131] print:hidden"
      style={{ fontFamily: 'var(--font-satoshi)' }}
    >
      <div className="flex flex-col font-medium" style={{ fontFamily: 'var(--font-notch)' }}>
        <p className="text-[clamp(2.35rem,6.53vw,5.88rem)] leading-[1.15] text-[#ff0000]">
          <RotatingCtaWord />
        </p>
        <p className="text-[clamp(1.65rem,4.21vw,3.79rem)] leading-[1.2] text-[#313131] max-w-[910px]">
          something meaningful <span className="text-[#848484]">together</span>.
        </p>
      </div>

      <div className="w-full h-px bg-[#848484]/35" role="separator" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10 lg:gap-12">
        <div className="flex flex-col gap-[16px] items-start max-w-[371px]">
          <p className="text-[16px] sm:text-[18px] leading-[25.2px] text-[#313131]">
            Drop me a message or reach out directly. I typically respond within 24 hours.
          </p>

          <Link
            to="/contact"
            data-cursor-label="Connect with me"
            className="inline-flex items-center justify-center gap-[10px] bg-[#ff0000] text-white px-[18px] py-[14px] sm:px-[20px] sm:py-[15px] rounded-[6px] text-[16px] sm:text-[18px] md:text-[22px] leading-none no-underline hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
          >
            <span>Connect with me</span>
            <span className="inline-flex items-center justify-center w-[12px] h-[12px] -rotate-90 shrink-0">
              <img
                src="/images/home/arrow-up-right-white.svg"
                alt=""
                className="w-[12px] h-[12px]"
              />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-8 sm:gap-12 lg:gap-[129px] items-start">
          <div className="flex flex-col gap-[8px] sm:min-w-[105px]">
            <p className="font-bold text-[12px] text-[#848484] tracking-wide">PAGES</p>
            <nav aria-label="Footer pages" className="flex flex-col gap-2.5 sm:gap-[12px] text-[14px] sm:text-[15px] text-[#313131]">
              {FOOTER_PAGES.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#313131] hover:text-[#ff0000] transition-colors no-underline w-fit focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="text-[#313131] hover:text-[#ff0000] transition-colors no-underline w-fit focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
                  >
                    {item.label}
                  </Link>
                )
              )}
            </nav>
          </div>

          <div className="flex flex-col gap-[8px] sm:min-w-[95px]">
            <p className="font-bold text-[12px] text-[#848484] tracking-wide">CONNECT</p>
            <nav aria-label="Social links" className="flex flex-col gap-2.5 sm:gap-[12px] text-[14px] sm:text-[15px] text-[#313131]">
              {FOOTER_CONNECT.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#313131] hover:text-[#ff0000] transition-colors no-underline w-fit focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="col-span-2 sm:col-auto flex flex-col gap-[8px] min-w-0 sm:min-w-[215px]">
            <p className="font-bold text-[12px] text-[#848484] tracking-wide">REACH OUT</p>
            <a
              href="mailto:abikrishna.prof@gmail.com"
              className="text-[16px] sm:text-[18px] text-[#313131] hover:text-[#ff0000] transition-colors no-underline w-fit break-all sm:break-normal focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
            >
              abikrishna.prof@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-[#848484]/35" role="separator" />

      <p className="font-bold text-[12px] text-[#848484] text-center">
        Designed and developed by Abikrishna S
      </p>
    </footer>
  );
}

export function NumberRunner({ value, padLength = 2, duration = 1.4, suffix = '', className = '', style }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (prefersReduced || !isInView) return;

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, value, duration, prefersReduced]);

  const raw = String(prefersReduced ? value : displayValue);
  const formatted = padLength > 0 ? raw.padStart(padLength, '0') : raw;

  return (
    <span ref={ref} className={`tabular-nums ${className}`} style={style}>
      {formatted}
      {suffix}
    </span>
  );
}

function ScrollWord({ word, progress, range, isLast }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className="inline-block">
        {word}
      </motion.span>
      {!isLast && ' '}
    </>
  );
}

export function ScrollOpacityText({ text, className = '' }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.45'],
  });

  if (prefersReduced) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  const words = text.split(' ');
  const total = words.length;

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => {
        const start = index / total;
        const end = (index + 1) / total;
        return (
          <ScrollWord
            key={`${index}-${word}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            isLast={index === total - 1}
          />
        );
      })}
    </p>
  );
}
