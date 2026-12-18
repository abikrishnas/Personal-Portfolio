import { useState } from 'react';
import { motion } from 'framer-motion';
import { useCardParallax } from '../hooks/useCardParallax';

export default function ProjectCard({ project, index = 0 }) {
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
  const targetUrl = project.figmaUrl || project.externalUrl || '#';

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: index * 0.06 }}
      className="h-full"
    >
      <a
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
          className={`h-full flex flex-col justify-between rounded-[15px] overflow-hidden border transition-colors duration-300 bg-white lg:will-change-transform ${
            enableHover && hovered
              ? 'border-[#313131] shadow-[0_16px_36px_rgba(0,0,0,0.08)]'
              : 'border-[#848484]/25'
          }`}
        >
          <div className="relative overflow-hidden h-[240px]">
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
          </div>

          <div className="p-5 flex items-center justify-between gap-4">
            <div>
              <p
                className="text-[18px] font-medium text-[#313131] leading-snug"
                style={{ fontFamily: 'var(--font-notch)' }}
              >
                {project.title}
              </p>
              <p className="text-[13px] text-[#848484] mt-0.5 flex items-center gap-2">
                <span>{project.category}</span>
              </p>
            </div>
            <span className="text-[13px] text-[#848484] tabular-nums shrink-0">{project.year}</span>
          </div>
        </motion.div>
      </a>
    </motion.div>
  );
}
