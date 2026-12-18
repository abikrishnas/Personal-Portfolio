import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { useTheme } from '../context/ThemeContext';

export default function NotFound({
  code = '404',
  titlePrefix = 'Page',
  titleHighlight = 'Not Found',
  description = "The page you're looking for doesn't exist, may have been moved, or encountered an unexpected error.",
  onReset,
}) {
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme('light');
  }, [setTheme]);

  return (
    <PageTransition>
      <div
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] min-h-[70vh] flex flex-col items-center justify-center text-center pt-14 sm:pt-[136px] lg:pt-[148px] pb-14 sm:pb-16"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2.5 mb-6 px-3.5 py-1.5 rounded-[4px] bg-[#f7f7f7] border border-[#848484]/25"
        >
          <img src="/images/home/dot-red.svg" alt="" className="w-[8px] h-[8px] shrink-0" />
          <p className="text-[13px] tracking-widest uppercase text-[#313131] font-medium">
            ABIKRISHNA S | {code}
          </p>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.45 }}
          className="font-medium text-[clamp(4.5rem,13vw,9.5rem)] leading-none text-[#ff0000] select-none"
          style={{ fontFamily: 'var(--font-notch)' }}
        >
          {code}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.45 }}
          className="mt-4 font-medium text-[clamp(2rem,5vw,3.75rem)] leading-[1.12] text-[#313131]"
          style={{ fontFamily: 'var(--font-notch)' }}
        >
          {titlePrefix} <span className="text-[#ff0000]">{titleHighlight}</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.45 }}
          className="mt-4 text-[16px] sm:text-[18px] text-[#848484] max-w-[480px] leading-relaxed"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            to="/"
            onClick={onReset}
            data-cursor-label="Back to Home"
            className="inline-flex items-center justify-center gap-[10px] bg-[#ff0000] text-white px-[22px] py-[15px] rounded-[6px] text-[17px] md:text-[19px] leading-none no-underline hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
          >
            <span>Back to Home</span>
            <span className="inline-flex items-center justify-center w-[12px] h-[12px] -rotate-90 shrink-0">
              <img src="/images/home/arrow-up-right-white.svg" alt="" className="w-[12px] h-[12px]" />
            </span>
          </Link>

          {onReset ? (
            <button
              type="button"
              onClick={onReset}
              data-cursor-label="Try Again"
              className="inline-flex items-center justify-center gap-2 bg-white hover:border-[#313131] text-[#313131] border border-[#848484]/35 px-[22px] py-[15px] rounded-[6px] text-[17px] md:text-[19px] leading-none cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
            >
              <span>Try Again</span>
            </button>
          ) : (
            <Link
              to="/works"
              data-cursor-label="Explore Works"
              className="inline-flex items-center justify-center gap-[10px] bg-white hover:border-[#313131] text-[#313131] border border-[#848484]/35 px-[22px] py-[15px] rounded-[6px] text-[17px] md:text-[19px] leading-none no-underline transition-colors focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
            >
              <span>Explore Works</span>
              <span className="inline-flex items-center justify-center w-[12px] h-[12px] -rotate-90 shrink-0">
                <img src="/images/home/arrow-up-right-dark.svg" alt="" className="w-[12px] h-[12px]" />
              </span>
            </Link>
          )}
        </motion.div>
      </div>
    </PageTransition>
  );
}
