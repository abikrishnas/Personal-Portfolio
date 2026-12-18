import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import ScrollReveal from '../components/ScrollReveal';
import ProjectCard from '../components/ProjectCard';
import { ScrollOpacityText } from '../components/PortfolioChrome';
import { projects, getProjectBySlug } from '../data/projects';
import { useTheme } from '../context/ThemeContext';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme('light');
  }, [slug, setTheme]);

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProjects = [];
  if (currentIndex !== -1) {
    for (let i = 1; i <= 3; i++) {
      nextProjects.push(projects[(currentIndex + i) % projects.length]);
    }
  }

  if (!project) return <Navigate to="/works" replace />;

  const primaryActionUrl = project.figmaUrl || project.externalUrl || '';
  const primaryActionLabel = project.figmaUrl ? 'Figma Design File' : 'Visit Live Site';

  return (
    <PageTransition>
      <div
        className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-[80px] pt-[128px] md:pt-[204px]"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        {/* ── HEADER ── */}
        <section aria-label="Project header" data-cursor-label={project.title}>
          <div className="mb-6">
            <Link
              to="/works"
              className="inline-flex items-center gap-2 text-[14px] uppercase tracking-wider text-[#848484] hover:text-[#ff0000] transition-colors no-underline"
            >
              <span>←</span>
              <span>Back to Works</span>
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center gap-3 text-[14px] md:text-[18px] text-[#313131]">
              <span className="uppercase">{project.category}</span>
              <img src="/images/home/dot-red.svg" alt="" className="w-[7px] h-[7px] shrink-0" />
              <span className="tabular-nums text-[#848484]">{project.year}</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <h1
                className="font-medium text-[#313131] text-[clamp(2.5rem,6vw,5.25rem)] leading-[1.1]"
                style={{ fontFamily: 'var(--font-notch)' }}
              >
                {project.title}
              </h1>

              <div className="flex flex-wrap items-center gap-3">
                {primaryActionUrl && (
                  <a
                    href={primaryActionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-[10px] bg-[#313131] hover:bg-[#ff0000] text-white px-[20px] py-[15px] rounded-[6px] text-[16px] md:text-[18px] leading-none no-underline transition-colors focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
                  >
                    <span>{primaryActionLabel}</span>
                    <span className="inline-flex items-center justify-center w-[12px] h-[12px] -rotate-90 shrink-0">
                      <img
                        src="/images/home/arrow-up-right-white.svg"
                        alt=""
                        className="w-[12px] h-[12px]"
                      />
                    </span>
                  </a>
                )}

                {project.slug === 'Silvalet' && (
                  <Link
                    to="/case-study/silvalet"
                    className="inline-flex items-center justify-center gap-[10px] bg-[#ff0000] text-white px-[20px] py-[15px] rounded-[6px] text-[16px] md:text-[18px] leading-none no-underline hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-[#ff0000] focus-visible:outline-offset-2"
                  >
                    <span>Full Case Study</span>
                    <span className="inline-flex items-center justify-center w-[12px] h-[12px] -rotate-90 shrink-0">
                      <img
                        src="/images/home/arrow-up-right-white.svg"
                        alt=""
                        className="w-[12px] h-[12px]"
                      />
                    </span>
                  </Link>
                )}
              </div>
            </div>

            {/* Metadata strip */}
            <div className="mt-6 pt-6 border-t border-[#848484]/25 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { label: 'ENGAGEMENT', value: project.Engagement || project.location },
                { label: 'YEAR', value: project.year },
                { label: 'SERVICES', value: project.services },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="font-bold text-[12px] tracking-wider uppercase text-[#848484] mb-1">
                    {label}
                  </p>
                  <p className="text-[16px] text-[#313131]">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero visual */}
          <div className="mt-10 rounded-[15px] overflow-hidden border border-[#848484]/25 bg-[#f7f7f7]">
            <motion.img
              src={project.images[0]}
              alt={project.title}
              initial={{ scale: 1.03 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-h-[680px] object-cover block"
            />
          </div>
        </section>

        {/* ── OVERVIEW & CHALLENGE ── */}
        <section
          data-cursor-label="Overview & Challenge"
          className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 pb-16 border-b border-[#848484]/25"
        >
          <div>
            <p className="font-bold text-[12px] tracking-wider uppercase text-[#848484] mb-3">
              OVERVIEW
            </p>
            <ScrollOpacityText
              text={project.description}
              className="text-[18px] md:text-[22px] leading-[1.6] text-[#313131]"
            />
          </div>

          <div>
            <p className="font-bold text-[12px] tracking-wider uppercase text-[#848484] mb-3">
              THE CHALLENGE
            </p>
            <p className="text-[17px] md:text-[20px] leading-[1.65] text-[#555555]">
              {project.challenge}
            </p>
          </div>
        </section>

        {/* ── VISUAL SHOWCASE GALLERY ── */}
        {project.images.length > 1 && (
          <section className="mt-16 md:mt-24 flex flex-col gap-12">
            {project.images.slice(1).map((img, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <figure>
                  <div className="rounded-[15px] overflow-hidden border border-[#848484]/25 bg-[#f7f7f7]">
                    <img
                      src={img}
                      alt={`${project.title} visual ${i + 2}`}
                      className="w-full max-h-[700px] object-cover block"
                    />
                  </div>
                  <figcaption className="mt-3 text-[13px] text-[#848484]">
                    {project.title} — Visual {i + 2}
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </section>
        )}

        {/* ── PROCESS ── */}
        <section data-cursor-label="Design Process" className="mt-16 md:mt-24 pt-14 border-t border-[#848484]/25">
          <p className="text-[14px] md:text-[18px] uppercase text-[#313131] mb-2">WORKFLOW</p>
          <h2
            className="font-medium text-[32px] md:text-[44px] text-[#313131] mb-10"
            style={{ fontFamily: 'var(--font-notch)' }}
          >
            Design <span className="text-[#ff0000]">Process</span>.
          </h2>

          <div className="border-t border-[#848484]/25">
            {project.process.map((step, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <div className="grid grid-cols-[3.5rem_1fr] gap-4 md:gap-8 py-8 border-b border-[#848484]/25 items-start">
                  <span
                    className="font-medium text-[24px] text-[#ff0000] tabular-nums leading-none pt-1"
                    style={{ fontFamily: 'var(--font-notch)' }}
                  >
                    {step.step}
                  </span>
                  <div>
                    <h3
                      className="font-medium text-[22px] md:text-[26px] text-[#313131] mb-2"
                      style={{ fontFamily: 'var(--font-notch)' }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-[16px] md:text-[18px] text-[#555555] leading-[1.65]">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ── RESULTS ── */}
        <section data-cursor-label="Key Results" className="mt-16 md:mt-24 pt-14 border-t border-[#848484]/25">
          <p className="text-[14px] md:text-[18px] uppercase text-[#313131] mb-2">IMPACT</p>
          <h2
            className="font-medium text-[32px] md:text-[44px] text-[#313131] mb-10"
            style={{ fontFamily: 'var(--font-notch)' }}
          >
            Key <span className="text-[#ff0000]">Results</span>.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.stats.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.08}>
                <div className="rounded-[15px] bg-[#f7f7f7] border border-[#848484]/25 p-7 h-full">
                  <p
                    className="font-medium text-[44px] md:text-[56px] text-[#ff0000] leading-none mb-3"
                    style={{ fontFamily: 'var(--font-notch)' }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-[15px] md:text-[16px] text-[#555555] leading-relaxed">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ── NEXT PROJECTS ── */}
        <section className="mt-16 md:mt-24 pt-14 border-t border-[#848484]/25">
          <p className="font-bold text-[12px] tracking-wider uppercase text-[#848484] mb-8">
            NEXT PROJECTS
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {nextProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
