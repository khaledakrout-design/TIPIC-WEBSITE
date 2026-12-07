import React, { useRef } from 'react';
import { Ship, Globe2, Award } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { IMAGES } from '../data/tipicData';
import { MaritimeImage } from './MaritimeImage';
import { MagneticButton } from './MagneticButton';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 72,
    damping: 24,
    mass: 0.9,
  });

  const backPhotoY = useTransform(smoothProgress, [0, 1], [-28, 28]);
  const frontPhotoY = useTransform(smoothProgress, [0, 1], [32, -32]);
  const badgeY = useTransform(smoothProgress, [0, 1], [-12, 12]);
  const badgeRotate = useTransform(smoothProgress, [0, 1], [-8, 8]);

  return (
    <section id="about" ref={sectionRef} className="py-14 sm:py-20 lg:py-28 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Column: Dynamic Layered Photo Collage with Original Imagery & Parallax */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[490px] lg:max-w-none h-[370px] sm:h-[490px] lg:h-[530px]">
              {/* Subtle dot matrix motif bottom-left behind front photo */}
              <div
                className="absolute bottom-2 left-[24%] w-28 h-28 opacity-35 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#8197a5 1.5px, transparent 1.5px)',
                  backgroundSize: '12px 12px',
                }}
                aria-hidden="true"
              />

              {/* Curved nautical trajectory line top-right */}
              <svg
                viewBox="0 0 110 72"
                className="hidden sm:block absolute top-3 right-[18%] w-20 h-14 text-[#63c6e4] pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 12C22 10 30 34 22 46C16 55 8 49 14 39C21 27 48 26 76 58"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M67 57L77 60L76 49"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Top-Left Aerial Tugboat & Container Vessel Photo */}
              <motion.div
                style={{ y: backPhotoY }}
                className="absolute top-0 left-0 w-[68%] h-[78%] rounded-none overflow-hidden shadow-lg will-change-transform"
              >
                <MaritimeImage
                  src={IMAGES.aboutAerialTug}
                  alt="Aerial tugboat assisting container vessel in deep Tunisian waters"
                  className="w-full h-full"
                  objectPosition="center center"
                />
              </motion.div>

              {/* Bottom-Right Vertical Container Ship Deck Photo */}
              <motion.div
                style={{ y: frontPhotoY }}
                className="absolute bottom-2 right-4 sm:right-6 w-[50%] h-[74%] rounded-none overflow-hidden shadow-2xl will-change-transform"
              >
                <MaritimeImage
                  src={IMAGES.aboutVerticalDeck}
                  alt="Vertical container ship deck perspective navigating open Mediterranean waters"
                  className="w-full h-full"
                  objectPosition="center center"
                />
              </motion.div>

              {/* Circular Sky Blue Ship Emblem overlapping upper-left of front photo */}
              <motion.div
                style={{ y: badgeY, rotate: badgeRotate }}
                initial={{ scale: 0.85, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute top-[22%] left-[56%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#63c6e4] text-white shadow-xl flex items-center justify-center z-10 will-change-transform"
                aria-hidden="true"
              >
                <Ship className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.6]" />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Narrative & Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold text-[#fe5624] mb-3">About Us</p>
            <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl lg:text-[40px] leading-[1.18] tracking-tight [text-wrap:balance]">
              Your Trusted P&amp;I Correspondent in Tunisia
            </h2>
            <p className="mt-5 text-[#8197a5] text-[15px] leading-relaxed max-w-lg">
              <strong className="text-[#084681] font-semibold">TIPIC</strong> supports{' '}
              <strong className="text-[#084681] font-semibold">P&amp;I Clubs</strong> and shipowners with the highest level of professionalism.
            </p>

            <div className="mt-7 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-none bg-[#edf6fb] border border-[#63c6e4]/35 flex items-center justify-center shrink-0">
                  <Globe2 className="w-5 h-5 text-[#63c6e4]" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#084681]">
                    Reliable Expertise
                  </h3>
                  <p className="mt-1 text-sm text-[#8197a5] leading-relaxed">
                    Precise solutions for every maritime emergency.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-none bg-[#edf6fb] border border-[#63c6e4]/35 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-[#63c6e4]" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#084681]">
                    Trusted P&amp;I Partner
                  </h3>
                  <p className="mt-1 text-sm text-[#8197a5] leading-relaxed">
                    Recognized by P&amp;I Clubs and shipowners,{' '}
                    <strong className="text-[#084681] font-semibold">TIPIC</strong> provides dependable and professional support.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-none bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm tracking-tight transition-colors duration-200 shadow-sm hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084681] whitespace-nowrap shrink-0"
              >
                See More
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
