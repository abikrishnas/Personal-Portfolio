import { useEffect } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { useTheme } from '../context/ThemeContext';

const EXPERIENCE = [
  {
    role: 'UI/UX DESIGNER',
    company: 'FOODO.AI',
    period: '01/2026 – 06/2026 · London area, United Kingdom',
    highlights: [
      'Contributed to creating user-friendly digital experiences through user research, wireframing, prototyping, and usability improvements across products including ChefBook, Olivv AI, and Foodo Delivery App.',
      'Designed scalable UI systems, reusable templates, and intuitive workflows aligned with both user needs and business goals.',
    ],
  },
  {
    role: 'UI/UX Design Intern',
    company: 'TiGRID Technologies',
    period: '09/2025 – 01/2026 · Trivandrum, Technopark',
    highlights: [
      'Designed user-centered digital experiences by creating wireframes, interactive prototypes, and intuitive interfaces.',
      'Collaborated with cross-functional engineering teams to improve usability and overall user satisfaction.',
    ],
  },
  {
    role: 'Junior Associate, Graphic Design',
    company: 'µlearn Foundation',
    period: '12/2024 – 07/2025 · Trivandrum, Technopark',
    highlights: [
      'Contributed to design projects by creating visual assets and supporting branding initiatives across community programs.',
      'Collaborated with multidisciplinary teams to deliver user-focused, impactful design solutions.',
    ],
  },
];

const CONTRIBUTIONS = [
  {
    title: 'Olivv.ai',
    url: 'https://olivv.ai/',
    displayUrl: 'https://olivv.ai/',
    summary:
      'Designed the UI and interactive prototypes for an AI-powered website platform helping restaurants create, manage, and grow their online presence from a single dashboard.',
  },
  {
    title: 'Silvalet',
    url: 'https://www.figma.com/design/5RQ8W7qZOl6NyHw6pvNLGi/Silvalet?node-id=62-5070&t=YLaeXHHqk38vOoby-1',
    displayUrl: 'Case Study & Figma Design',
    summary:
      'End-to-end UX research, information architecture, and mobile app framework for elderly home and hospital care—streamlining caregiver discovery, guided booking, and live family tracking.',
  },
];

const EDUCATION = [
  {
    degree: 'Bachelor of Technology — Computer Science and Engineering',
    school: 'St: Thomas Institute for Science and Technology',
    period: '12/2021 – 05/2025',
    location: 'Trivandrum, India',
  },
  {
    degree: 'Higher Secondary School — Bio Maths',
    school: 'Technical Higher Secondary School',
    period: '06/2018 – 03/2020',
    location: 'Trivandrum, India',
  },
];

const SKILLS = [
  'User Research',
  'Usability Testing',
  'Persona Creation',
  'Journey Mapping',
  'Mobile App Design',
  'Web Design',
  'Responsive Design',
  'Wireframing',
  'Prototyping',
  'Design Systems',
  'User Flows',
  'Dashboard Design',
];

const ACTIVITIES = [
  'Design Mentor',
  'Community Contributor',
  'Workshop Facilitator',
  'Built Personal Design Projects',
  'Managed Creative Teams',
  '5K+ Karma Points (µlearn Foundation)',
  'UX PORT 80 Coordinator',
];

function ResumeSectionHeading({ children }) {
  return (
    <h2 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#848484] pb-3 border-b border-[#848484]/20 mb-5 print:pb-1.5 print:mb-2.5">
      {children}
    </h2>
  );
}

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
          <div className="relative bg-white border border-[#848484]/25 rounded-[12px] shadow-[0_24px_70px_rgba(0,0,0,0.06)] p-7 sm:p-14 md:p-16 flex flex-col gap-11 print:border-0 print:rounded-none print:shadow-none print:p-0 print:gap-4">
            {/* Resume Top Header */}
            <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 border-b border-[#848484]/20 print:flex-row print:items-start print:pb-3.5">
              <div>
                <h2
                  className="font-medium text-[26px] sm:text-[32px] leading-tight tracking-tight text-[#313131] print:text-[28px]"
                  style={{ fontFamily: 'var(--font-notch)' }}
                >
                  ABIKRISHNA <span className="text-[#848484] font-normal">S</span>
                </h2>
                <p className="text-[14px] text-[#ff0000] font-medium mt-0.5 print:text-[13px]">Designer</p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-[#555555] print:mt-2">
                  <a
                    href="https://www.linkedin.com/in/abikrishna-s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#ff0000] transition-colors no-underline text-[#555555]"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    <span>linkedin.com/in/abikrishna-s</span>
                  </a>

                  <a
                    href="https://abikrishna.netlify.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#ff0000] transition-colors no-underline text-[#555555]"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                    <span>abikrishna.netlify.app</span>
                  </a>
                </div>
              </div>

              <div className="sm:text-right text-[12px] text-[#555555] flex flex-col gap-1 leading-snug print:text-right">
                <a
                  href="tel:+918606313088"
                  className="text-[#313131] font-medium hover:text-[#ff0000] transition-colors no-underline"
                >
                  +91 8606313088
                </a>
                <a
                  href="mailto:abikrishna.prof@gmail.com"
                  className="text-[#313131] hover:text-[#ff0000] transition-colors no-underline"
                >
                  abikrishna.prof@gmail.com
                </a>
                <span className="text-[#848484]">Trivandrum, India</span>
              </div>
            </header>

            {/* Profile */}
            <section>
              <ResumeSectionHeading>PROFILE</ResumeSectionHeading>
              <p className="text-[14px] text-[#555555] leading-[1.7] print:text-[12.5px] print:leading-[1.5]">
                I solve problems through thoughtful design, creating user-friendly experiences and
                meaningful digital solutions. I&apos;m curious, collaborative, and focused on creating
                designs that make a real impact.
              </p>
            </section>

            {/* Experience */}
            <section>
              <ResumeSectionHeading>EXPERIENCE</ResumeSectionHeading>
              <div className="flex flex-col gap-6 print:gap-3">
                {EXPERIENCE.map((item) => (
                  <div key={`${item.role}-${item.period}`} className="print:break-inside-avoid">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <p className="text-[14.5px] text-[#313131] print:text-[13px]">
                        <span className="font-bold">{item.role}</span>
                        <span className="text-[#848484]"> - </span>
                        <span className="font-medium">{item.company}</span>
                      </p>
                      <span className="text-[12px] text-[#848484] tabular-nums print:text-[11px]">
                        {item.period}
                      </span>
                    </div>
                    <ul className="mt-2.5 flex flex-col gap-1.5 text-[13.5px] text-[#555555] leading-[1.65] list-disc pl-4 print:mt-1 print:gap-0.5 print:text-[12px] print:leading-[1.45]">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Contributions */}
            <section className="print:break-inside-avoid">
              <ResumeSectionHeading>CONTRIBUTIONS</ResumeSectionHeading>
              <div className="flex flex-col gap-5 print:grid print:grid-cols-2 print:gap-5">
                {CONTRIBUTIONS.map((item) => (
                  <div key={item.title}>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="text-[14.5px] font-medium text-[#313131] print:text-[13px]">{item.title}</h3>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-label={`${item.title} ↗`}
                        className="text-[12px] text-[#848484] hover:text-[#ff0000] transition-colors no-underline print:text-[11px]"
                      >
                        {item.displayUrl}
                      </a>
                    </div>
                    <p className="text-[13.5px] text-[#555555] leading-[1.65] mt-1.5 print:text-[12px] print:leading-[1.45] print:mt-1">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Skills & Additional Activities */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-10 print:grid-cols-2 print:gap-6 print:break-inside-avoid">
              <div>
                <ResumeSectionHeading>SKILLS</ResumeSectionHeading>
                <div className="flex flex-wrap gap-2 print:gap-1.5">
                  {SKILLS.map((skill) => (
                    <span
                      key={skill}
                      className="text-[12px] text-[#313131] bg-[#f7f7f7] border border-[#848484]/20 px-3 py-1.5 rounded-[4px] print:text-[11px] print:px-2 print:py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <ResumeSectionHeading>ADDITIONAL ACTIVITIES</ResumeSectionHeading>
                <ul className="flex flex-col gap-2 text-[13.5px] text-[#555555] list-disc pl-4 print:grid print:grid-cols-2 print:gap-x-4 print:gap-y-1 print:text-[11.5px]">
                  {ACTIVITIES.map((act) => (
                    <li key={act}>{act}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Education */}
            <section className="print:break-inside-avoid">
              <ResumeSectionHeading>EDUCATION</ResumeSectionHeading>
              <div className="flex flex-col gap-5 print:gap-2">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 print:flex-row print:items-baseline"
                  >
                    <div>
                      <p className="text-[14.5px] font-bold text-[#313131] print:text-[12.5px]">{edu.degree}</p>
                      <p className="text-[13.5px] text-[#555555] mt-1 print:text-[12px] print:mt-0.5">{edu.school}</p>
                    </div>
                    <p className="text-[12px] text-[#848484] tabular-nums shrink-0 print:text-[11px]">
                      {edu.period} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </motion.section>
      </div>
    </PageTransition>
  );
}
