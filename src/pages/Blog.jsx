import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { useTheme } from '../context/ThemeContext';

export default function Blog() {
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme('light');
  }, [setTheme]);

  return (
    <PageTransition>
      <div
        className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[80px] min-h-[70vh] flex flex-col items-center justify-center text-center pt-[140px] pb-12"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2.5 mb-6 px-3.5 py-1.5 rounded-[4px] bg-[#f7f7f7] border border-[#848484]/25"
        >
          <img src="/images/home/dot-red.svg" alt="" className="w-[8px] h-[8px] shrink-0" />
          <p className="text-[13px] tracking-widest uppercase text-[#313131] font-medium">
            ABIKRISHNA S | BLOG
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="font-medium text-[clamp(3rem,8vw,6rem)] leading-[1.08] text-[#313131] mb-8"
          style={{ fontFamily: 'var(--font-notch)' }}
        >
          Coming <span className="text-[#ff0000]">Soon</span>.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
        >
          <Link
            to="/works"
            className="inline-flex items-center justify-center gap-[10px] bg-[#ff0000] text-white px-[20px] py-[15px] rounded-[6px] text-[18px] md:text-[22px] leading-none no-underline hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
          >
            <span>Explore Works</span>
            <span className="inline-flex items-center justify-center w-[12px] h-[12px] -rotate-90 shrink-0">
              <img
                src="/images/home/arrow-up-right-white.svg"
                alt=""
                className="w-[12px] h-[12px]"
              />
            </span>
          </Link>
        </motion.div>
      </div>
    </PageTransition>
  );
}
