import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import { NumberRunner, ScrollOpacityText } from '../components/PortfolioChrome';
import { useCardParallax } from '../hooks/useCardParallax';
import { useTheme } from '../context/ThemeContext';

function BrandLogosList({ hidden = false }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-[52.7px] pr-[52.7px]"
    >
      {/* µlearn */}
      <div
        className="relative shrink-0 w-[93.753px] h-[33.522px]"
        aria-label={hidden ? undefined : 'µlearn'}
        data-cursor-label="µLearn Foundation"
      >
        <img
          src="/images/home/mulearn-tm.svg"
          alt=""
          className="absolute left-[88.83px] top-0 w-[4.92px] h-[2.46px] max-w-none"
        />
        <img
          src="/images/home/mulearn-mark.svg"
          alt={hidden ? '' : 'µlearn'}
          className="absolute left-0 top-[2.46px] w-[93.753px] h-[25.384px] max-w-none"
        />
        <img
          src="/images/home/mulearn-gtech.svg"
          alt=""
          className="absolute left-[34.41px] top-[27.84px] w-[59.342px] h-[5.678px] max-w-none"
        />
      </div>

      {/* Silvalet */}
      <img
        src="/images/home/logo-silvalet.svg"
        alt={hidden ? '' : 'Silvalet'}
        data-cursor-label="Silvalet"
        className="shrink-0 w-[101.093px] h-[33.333px]"
      />

      {/* Foodo */}
      <img
        src="/images/home/logo-foodo.svg"
        alt={hidden ? '' : 'Foodo'}
        data-cursor-label="Foodo"
        className="shrink-0 w-[61.899px] h-[33.333px]"
      />

      {/* Newtreatsious */}
      <div
        className="relative shrink-0 w-[49.661px] h-[33.332px]"
        aria-label={hidden ? undefined : 'Newtreatsious'}
        data-cursor-label="Newtreatsious"
      >
        <img
          src="/images/home/newtreatsious-mark.svg"
          alt={hidden ? '' : 'Newtreatsious'}
          className="absolute left-[13.34px] top-0 w-[22.98px] h-[22.99px] max-w-none"
        />
        <img
          src="/images/home/newtreatsious-text.svg"
          alt=""
          className="absolute left-0 top-[25.02px] w-[49.661px] h-[8.309px] max-w-none"
        />
      </div>

      {/* UX:80 */}
      <div
        className="relative shrink-0 w-[97.406px] h-[33.333px] overflow-hidden"
        role={hidden ? undefined : 'img'}
        aria-label={hidden ? undefined : 'UX:80'}
        data-cursor-label="UX PORT 80"
      >
        <div
          className="absolute bg-[#848484] h-[56.755px] left-[-8.56px] top-[-11.71px] w-[113.961px]"
          style={{
            WebkitMaskImage: 'url("/images/home/logo-ux80-mask.png")',
            maskImage: 'url("/images/home/logo-ux80-mask.png")',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: '8.558px 11.711px',
            maskPosition: '8.558px 11.711px',
            WebkitMaskSize: '97.406px 33.333px',
            maskSize: '97.406px 33.333px',
          }}
        />
      </div>

      {/* pulsetap */}
      <img
        src="/images/home/logo-pulsetap.svg"
        alt={hidden ? '' : 'Pulsetap'}
        data-cursor-label="Pulsetap"
        className="shrink-0 w-[134.681px] h-[33.445px]"
      />
    </div>
  );
}

function TrustedByLogos() {
  return (
    <div className="mt-12 sm:mt-16 lg:mt-[105px] max-w-[802px] w-full">
      <p
        className="text-[16px] md:text-[20.912px] text-[#848484] leading-normal"
        style={{ fontFamily: 'var(--font-satoshi)' }}
      >
        Trusted By
      </p>

      <div className="relative mt-[16px] w-full overflow-hidden">
        <div className="w-full overflow-x-auto no-scrollbar">
          <div className="marquee-track items-center" style={{ animationDuration: '22s' }}>
            <BrandLogosList />
            <BrandLogosList hidden />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white to-transparent"
        />
      </div>
    </div>
  );
}

const HOME_WORK_CARDS = [
  {
    id: 'silvalet',
    cursorLabel: 'Silvalet · Elderly Care',
    gradient: 'linear-gradient(180deg, rgba(178, 253, 255, 0.28) -45.715%, #00dee3 100%)',
    eyebrowLeft: 'CONSUMER MOBILE APP',
    eyebrowRight: 'CARE FOR ELDERS',
    textClass: 'text-[#313131]',
    title: 'SILVALET',
    description:
      'Silvalet offers on demand elderly care, companionship, and daily support, making trusted care accessible to families anytime, anywhere.',
    href: 'https://www.figma.com/design/5RQ8W7qZOl6NyHw6pvNLGi/Silvalet?node-id=62-5070&t=YLaeXHHqk38vOoby-1',
    ctaCursorLabel: 'View Silvalet ↗',
    ctaClass: 'bg-[#313131] text-white focus-visible:outline-[#313131]',
    arrowSrc: '/images/home/arrow-up-right-white.svg',
    secondaryCta: {
      label: 'Read Research',
      to: '/case-study/silvalet',
      cursorLabel: 'Read Silvalet Research',
      className: 'bg-white text-[#313131] focus-visible:outline-[#313131]',
      arrowSrc: '/images/home/arrow-up-right-dark.svg',
    },
    imageSrc: '/images/opt/silvalet-mockups.webp',
    imageAlt: 'Silvalet elderly care mobile app screens',
    imageWidthClass: 'w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[324px]',
  },
  {
    id: 'chefbook',
    cursorLabel: 'Chef Book · Marketing App',
    gradient: 'linear-gradient(180deg, rgba(149, 0, 255, 0.28) -30.85%, #782dad 100%)',
    eyebrowLeft: 'CONSUMER MOBILE APP',
    eyebrowRight: 'MARKETING PLATFORM',
    textClass: 'text-white',
    title: 'CHEF BOOK',
    description:
      'AI-powered social media marketing platform helping restaurants create, publish, and optimize content effortlessly.',
    href: 'https://www.figma.com/design/FxaOeZPn4TCWPuRg1OxNyu/Foodo---Chef-Book?node-id=2-36654&t=wvLe9bSkrL5WGeF5-1',
    ctaCursorLabel: 'View Chef Book ↗',
    ctaClass: 'bg-white text-[#313131] focus-visible:outline-white',
    arrowSrc: '/images/home/arrow-up-right-dark.svg',
    imageSrc: '/images/opt/chefbook-mockups.webp',
    imageAlt: 'Chef Book restaurant marketing mobile app screens',
    imageWidthClass: 'w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[315px]',
  },
];

function HomeWorkCard({ card, index }) {
  const {
    cardRef,
    enableParallax,
    cardScale,
    mediaY,
    contentY,
    rotateX,
    rotateY,
    mediaShiftX,
    mediaShiftY,
    handleMouseMove,
    handleMouseLeave,
  } = useCardParallax({ index, mediaRange: 34, contentRange: 10, tiltMax: 2.5 });

  return (
    <motion.article
      ref={cardRef}
      data-cursor-label={card.cursorLabel}
      onMouseMove={enableParallax ? handleMouseMove : undefined}
      onMouseLeave={enableParallax ? handleMouseLeave : undefined}
      className="rounded-[15px] px-5 py-7 sm:px-8 sm:py-9 lg:px-[50px] lg:py-[40px] overflow-hidden will-change-transform"
      style={{
        backgroundImage: card.gradient,
        ...(enableParallax ? { perspective: 1200, rotateX, rotateY, scale: cardScale } : {}),
      }}
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-10">
        <motion.div
          style={enableParallax ? { y: contentY } : undefined}
          className="flex flex-col gap-6 md:gap-[41px] items-start max-w-[603px]"
        >
          <div className={`flex flex-wrap items-center gap-[12px] text-[14px] md:text-[20.912px] leading-normal ${card.textClass}`}>
            <span>{card.eyebrowLeft}</span>
            <img src="/images/home/dot-red.svg" alt="" className="w-[8px] h-[8px] shrink-0" />
            <span>{card.eyebrowRight}</span>
          </div>

          <div className="flex flex-col gap-[16px] items-start w-full">
            <div className="flex flex-col gap-[4px] items-start w-full">
              <h3
                className={`font-medium text-[34px] md:text-[49.416px] leading-[1.2] ${card.textClass}`}
                style={{ fontFamily: 'var(--font-notch)' }}
              >
                {card.title}
              </h3>
              <p className={`text-[17px] md:text-[25px] leading-[1.5] ${card.textClass}`}>
                {card.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-label={card.ctaCursorLabel}
                className={`inline-flex items-center justify-center gap-[10px] px-4 py-3.5 sm:px-[20px] sm:py-[15px] rounded-[6px] text-[15px] sm:text-[18px] lg:text-[22px] leading-none no-underline hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 ${card.ctaClass}`}
              >
                <span>View Design</span>
                <span className="inline-flex items-center justify-center w-[12px] h-[12px] -rotate-90 shrink-0">
                  <img src={card.arrowSrc} alt="" className="w-[12px] h-[12px]" />
                </span>
              </a>

              {card.secondaryCta && (
                <Link
                  to={card.secondaryCta.to}
                  data-cursor-label={card.secondaryCta.cursorLabel}
                  className={`inline-flex items-center justify-center gap-[10px] px-4 py-3.5 sm:px-[20px] sm:py-[15px] rounded-[6px] text-[15px] sm:text-[18px] lg:text-[22px] leading-none no-underline hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 ${card.secondaryCta.className}`}
                >
                  <span>{card.secondaryCta.label}</span>
                  <span className="inline-flex items-center justify-center w-[12px] h-[12px] -rotate-90 shrink-0">
                    <img src={card.secondaryCta.arrowSrc} alt="" className="w-[12px] h-[12px]" />
                  </span>
                </Link>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          style={enableParallax ? { y: mediaY } : undefined}
          className="shrink-0 flex justify-center lg:justify-end"
        >
          <motion.img
            src={card.imageSrc}
            alt={card.imageAlt}
            loading="lazy"
            decoding="async"
            style={enableParallax ? { x: mediaShiftX, y: mediaShiftY } : undefined}
            className={`${card.imageWidthClass} h-auto object-contain will-change-transform`}
          />
        </motion.div>
      </div>
    </motion.article>
  );
}

export default function Home() {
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
        {/* ── HERO + TRUSTED BY ── */}
        <section aria-label="Introduction">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-[9px] items-start"
          >
            <div className="flex h-[40px] items-center py-[6px]">
              <p className="text-[14px] sm:text-[18px] lg:text-[20.912px] leading-normal text-[#313131] whitespace-pre">
                {'ABIKRISHNA S  |  HOME'}
              </p>
            </div>

            <h1
              className="flex flex-col gap-1.5 sm:gap-[8px] font-medium text-[#313131] text-[clamp(2.1rem,6.12vw,5.51rem)] leading-[1.2]"
              style={{ fontFamily: 'var(--font-notch)' }}
            >
              <span>
                Re<span className="text-[#ff0000]">search</span>.
              </span>
              <span>
                <span className="text-[#ff0000]">Building</span> Solution.
              </span>
              <span>
                Shiping the <span className="text-[#ff0000]">Products</span>.
              </span>
            </h1>

            <p className="mt-1 text-[17px] sm:text-[21px] lg:text-[25px] leading-[1.5] text-[#313131] max-w-[930px]">
              A designer who thinks in systems and builds with curiosity. From problem to product,{' '}
              <br className="hidden lg:inline" />
              I&apos;m driven by clarity, thoughtful design, and experiences that just make sense.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <TrustedByLogos />
          </motion.div>
        </section>

        {/* ── KNOW ME / ABOUT MYSELF ── */}
        <section
          aria-labelledby="about-heading"
          className="mt-14 sm:mt-20 lg:mt-[117px] flex flex-col lg:flex-row lg:items-end justify-between gap-8 sm:gap-10 lg:gap-[117px]"
        >
          <div className="flex flex-col gap-[16px] max-w-[711px]">
            <div className="flex flex-col gap-[8px]">
              <p className="text-[15px] md:text-[20.912px] leading-normal text-[#313131]">
                KNOW ME
              </p>
              <h2
                id="about-heading"
                className="font-medium text-[34px] md:text-[49.416px] leading-[1.2] text-[#313131]"
                style={{ fontFamily: 'var(--font-notch)' }}
              >
                About <span className="text-[#ff0000]">Myself</span>.
              </h2>
            </div>
            <ScrollOpacityText
              text="I solve problems through thoughtful design, creating intuitive experiences and meaningful digital solutions. Bridging design and code, I turn complex challenges into impactful products."
              className="text-[17px] md:text-[25px] leading-[1.5] text-[#313131]"
            />
          </div>

          <div className="flex items-center justify-center sm:justify-start lg:justify-center gap-8 sm:gap-14 lg:gap-[65px] lg:px-[52px] shrink-0">
            <div className="flex flex-col items-center justify-center min-w-[92px]">
              <NumberRunner
                value={2}
                duration={1.1}
                className="font-medium text-[48px] sm:text-[64px] lg:text-[80.199px] leading-none text-[#ff0000]"
                style={{ fontFamily: 'var(--font-notch)' }}
              />
              <span className="mt-2 text-[14px] sm:text-[17px] lg:text-[20.912px] leading-[1.3] text-[#313131] text-center">
                YEARS IN
                <br />
                DESIGN
              </span>
            </div>

            <div className="w-px h-[82px] sm:h-[108px] lg:h-[128.5px] bg-[#848484]/50 shrink-0" aria-hidden="true" />

            <div className="flex flex-col items-center justify-center">
              <NumberRunner
                value={25}
                duration={1.5}
                className="font-medium text-[48px] sm:text-[64px] lg:text-[80.199px] leading-none text-[#ff0000]"
                style={{ fontFamily: 'var(--font-notch)' }}
              />
              <span className="mt-2 text-[14px] sm:text-[17px] lg:text-[20.912px] leading-[1.3] text-[#313131] text-center">
                PROJECTS
                <br />
                DELIVERD
              </span>
            </div>
          </div>
        </section>

        {/* ── MY WORKS / PRODUCT SHIPPED FOR OTHERS ── */}
        <section aria-labelledby="works-heading" className="mt-14 sm:mt-20 lg:mt-[117px]">
          <div className="flex flex-col gap-[8px]">
            <p className="text-[15px] md:text-[20.912px] leading-normal text-[#313131]">
              MY WORKS
            </p>
            <h2
              id="works-heading"
              className="font-medium text-[32px] md:text-[49.416px] leading-[1.2] text-[#313131]"
              style={{ fontFamily: 'var(--font-notch)' }}
            >
              Product <span className="text-[#ff0000]">Shipped</span> for Others.
            </h2>
          </div>

          <div className="mt-[16px] flex flex-col gap-[24px]">
            {HOME_WORK_CARDS.map((card, index) => (
              <HomeWorkCard key={card.id} card={card} index={index} />
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
