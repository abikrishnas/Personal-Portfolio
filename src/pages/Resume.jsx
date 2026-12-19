import { useEffect } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { useTheme } from '../context/ThemeContext';

export default function Resume() {
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme('light');
  }, [setTheme]);

  return (
    <PageTransition>
      <div
        className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[80px] pt-12 sm:pt-[136px] lg:pt-[180px] print:max-w-none print:px-0 print:pt-0"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        {/* ── CENTERED HEADER ── */}
        <section className="flex flex-col items-center text-center print:hidden">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2.5 text-[12px] sm:text-[13px] tracking-[0.12em] uppercase text-[#313131] mb-3">
              <span>ABIKRISHNA S</span>
              <img src="/images/home/dot-red.svg" alt="" className="w-[6px] h-[6px] shrink-0" />
              <span>RESUME</span>
            </div>

            <h1
              className="font-medium text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.1] text-[#313131]"
              style={{ fontFamily: 'var(--font-notch)' }}
            >
              <span className="text-[#848484]">Sure,</span> let&apos;s keep it{' '}
              <span className="text-[#ff0000]">formal</span>.
            </h1>

            <p className="mt-4 text-[15px] sm:text-[17px] text-[#848484] max-w-[420px] leading-relaxed">
              For recruiters, hiring managers, and anyone who prefers the short version.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="/images/ABIKRISHNA S - CV.pdf"
                download="ABIKRISHNA S - CV.pdf"
                data-cursor-label="Download Resume PDF"
                className="inline-flex items-center gap-2.5 bg-[#313131] hover:bg-[#ff0000] text-white px-5 py-3 rounded-[8px] text-[15px] font-medium no-underline transition-colors focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
              >
                <span>Download</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>
            </div>
          </motion.div>
        </section>

        {/* ── STACKED PAPER RESUME SHEET ── */}
        <motion.section
          aria-label="Resume document"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-[840px] mx-auto mt-12 md:mt-16 print:mt-0 print:max-w-none"
        >
          {/* Tilted background sheet */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute inset-0 rounded-[12px] bg-[#f5f5f5] border border-[#848484]/20 rotate-[1.4deg] translate-y-1 pointer-events-none print:hidden"
          />

          {/* Main resume sheet */}
          <div className="relative bg-white border border-[#848484]/25 rounded-[12px] shadow-[0_24px_70px_rgba(0,0,0,0.06)] overflow-hidden p-2 sm:p-4 print:border-0 print:rounded-none print:shadow-none print:p-0">
            <img
              src="/images/opt/resume-preview.webp"
              alt="Abikrishna S — UI/UX Designer Resume"
              width={1600}
              height={2264}
              decoding="async"
              className="w-full h-auto block rounded-[8px] print:rounded-none"
            />
          </div>
        </motion.section>
      </div>
    </PageTransition>
  );
}
