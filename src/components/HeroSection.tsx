import React, { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { IMAGES } from '../data/tipicData';
import { MaritimeImage } from './MaritimeImage';
import { TipicLogo } from './TipicLogo';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onExploreServices: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExploreServices }) => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 72,
    damping: 24,
    mass: 0.9,
  });

  // Independent ocean water depth parallax vs container vessel forward advance
  const waterParallaxY = useTransform(smoothProgress, [0, 1], ['0%', '14%']);
  const shipTranslateX = useTransform(smoothProgress, [0, 1], ['0%', '-4%']);
  const shipTranslateY = useTransform(smoothProgress, [0, 1], ['0%', '5%']);
  const shipScale = useTransform(smoothProgress, [0, 1], [1.02, 1.1]);
  const watermarkY = useTransform(smoothProgress, [0, 1], ['0%', '-10%']);
  const contentY = useTransform(smoothProgress, [0, 1], ['0%', '8%']);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative bg-[#084681] overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-20 md:pt-40 md:pb-28 md:min-h-[680px] lg:min-h-[720px] flex items-center"
    >
      {/* Background Ocean Depth Layer + Original Horizontal Container Ship Visual */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Container vessel advancing leftwards on scroll with calm sea swell motion */}
        <motion.div
          style={{
            x: shipTranslateX,
            y: shipTranslateY,
            scale: shipScale,
          }}
          className="absolute -inset-x-6 -inset-y-4 will-change-transform"
        >
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full"
          >
            <MaritimeImage
              src={IMAGES.heroOriginalVessel}
              alt="Top-down aerial view of a container ship cutting through deep blue waters with white wake"
              className="w-full h-full"
              objectPosition="82% center"
              fallbackTitle="TIPIC Maritime Operations"
            />
          </motion.div>
        </motion.div>

        {/* Deep water depth contour layer exhibiting subtle counter-parallax */}
        <motion.div
          style={{ y: waterParallaxY }}
          className="absolute -inset-y-12 inset-x-0 opacity-20 will-change-transform"
          aria-hidden="true"
        >
          <svg viewBox="0 0 1440 800" className="w-full h-full object-cover" fill="none">
            <path d="M-100 180 Q 320 120 740 210 T 1540 160" stroke="#63c6e4" strokeWidth="1.2" />
            <path d="M-100 320 Q 360 250 820 350 T 1540 290" stroke="#63c6e4" strokeWidth="1" />
            <path d="M-100 470 Q 400 400 860 500 T 1540 440" stroke="#63c6e4" strokeWidth="1.2" />
            <path d="M-100 620 Q 440 550 900 650 T 1540 590" stroke="#63c6e4" strokeWidth="1" />
          </svg>
        </motion.div>

        {/* Subtle Indigo Dye left-side readability scrim keeping the ship vibrant */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(8,70,129,0.72) 0%, rgba(8,70,129,0.48) 38%, rgba(8,70,129,0.16) 56%, rgba(8,70,129,0) 76%)',
          }}
        />
        {/* Mobile & tablet contrast scrim ensuring crisp white text legibility over wake foam */}
        <div
          className="lg:hidden absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(8,70,129,0.88) 0%, rgba(8,70,129,0.78) 60%, rgba(8,70,129,0.55) 100%)',
          }}
        />
        {/* Subtle bottom atmospheric scrim */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#084681]/45 to-transparent" />
      </div>

      {/* Mobile-only SVG watermark (desktop already displays the original baked crest watermark in the bottom-right corner) */}
      <motion.div
        style={{ y: watermarkY }}
        className="lg:hidden pointer-events-none absolute -bottom-8 right-4 sm:right-12 opacity-[0.14] will-change-transform"
        aria-hidden="true"
      >
        <TipicLogo variant="watermark" className="w-32 h-36 sm:w-48 sm:h-52" />
      </motion.div>

      {/* Foreground Content */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
      >
        <div className="max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold text-white tracking-tight leading-[1.12] [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.85rem, 4.3vw, 3.65rem)' }}
          >
            <span className="text-[#63c6e4]">TIPIC</span>, Your P&amp;I Correspondent in Tunisia, Available{' '}
            <span className="text-[#63c6e4] tabular-nums">24/7</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 sm:mt-6 text-sm sm:text-lg text-white/90 leading-relaxed max-w-xl"
          >
            Delivering expert marine surveys, swift pollution response, and comprehensive medical &amp; legal support across all Tunisian ports.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              type="button"
              onClick={onExploreServices}
              className="inline-flex items-center gap-2 px-6 py-3 sm:px-7 sm:py-3.5 rounded-xl bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm tracking-tight transition-colors duration-200 shadow-lg shadow-[#063665]/40 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap shrink-0"
            >
              <span>Explore Services</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
