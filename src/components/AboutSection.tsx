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
          {/* Left Column: Dynamic Layered Photo Collage with Parallax */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none h-[340px] sm:h-[480px] lg:h-[500px]">
              {/* Subtle dot matrix motif */}
              <div
                className="absolute bottom-6 left-12 w-32 h-32 opacity-30 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(#8197a5 1.5px, transparent 1.5px)',
                  backgroundSize: '14px 14px',
                }}
                aria-hidden="true"
              />

              {/* Curved nautical trajectory line */}
              <svg
                viewBox="0 0 120 80"
                className="hidden sm:block absolute top-14 right-6 w-24 h-16 text-[#63c6e4] pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 66C36 62 56 38 64 20C68 10 56 4 49 12C43 19 52 34 72 34C90 34 104 22 114 14"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M106 11L116 13L112 23"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Top-Left Aerial Container Vessel Image */}
              <motion.div
                style={{ y: backPhotoY }}
                className="absolute top-0 left-0 w-[62%] h-[60%] rounded-xl overflow-hidden shadow-lg border-4 border-white will-change-transform"
              >
                <MaritimeImage
                  src={IMAGES.heroVessel}
                  alt="Aerial container vessel navigating deep Tunisian waters"
                  className="w-full h-full"
                  objectPosition="center center"
                />
              </motion.div>

              {/* Bottom-Right Vertical Ship Bow Image */}
              <motion.div
                style={{ y: frontPhotoY }}
                className="absolute bottom-0 right-0 w-[56%] h-[68%] rounded-xl overflow-hidden shadow-2xl border-4 border-white will-change-transform"
              >
                <MaritimeImage
                  src={IMAGES.shipBow}
                  alt="Container ship bow cutting through blue ocean swells"
                  className="w-full h-full"
                  objectPosition="center 35%"
                />
              </motion.div>

              {/* Circular Sky Blue Maritime Badge with subtle parallax */}
              <motion.div
                style={{ y: badgeY, rotate: badgeRotate }}
                initial={{ scale: 0.85, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute top-[34%] left-[44%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#63c6e4] text-white border-4 border-white shadow-xl flex items-center justify-center z-10 will-change-transform"
                aria-hidden="true"
              >
                <Ship className="w-6 h-6 sm:w-8 sm:h-8" />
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
            <p className="text-sm font-semibold text-[#63c6e4] mb-3">About Us</p>
            <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl leading-[1.18] tracking-tight [text-wrap:balance]">
              Your Trusted P&amp;I Correspondent in Tunisia
            </h2>
            <p className="mt-5 text-[#8197a5] text-base leading-relaxed">
              <strong className="text-[#084681] font-semibold">TIPIC</strong> supports international <strong className="text-[#084681] font-semibold">P&amp;I Clubs</strong>, hull underwriters, and shipowners across every Tunisian commercial port with independent surveys, rapid incident containment, and authoritative local legal liaison.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#63c6e4]/12 border border-[#63c6e4]/30 flex items-center justify-center shrink-0">
                  <Globe2 className="w-5 h-5 text-[#63c6e4]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#084681]">
                    Reliable Expertise Across All Tunisian Ports
                  </h3>
                  <p className="mt-1 text-sm text-[#8197a5] leading-relaxed">
                    Direct operational presence in Rades, La Goulette, Bizerte, Sousse, Sfax, Gabes, Skhira, and Zarzis.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#63c6e4]/12 border border-[#63c6e4]/30 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-[#63c6e4]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-[#084681]">
                    Trusted P&amp;I &amp; Admiralty Partner
                  </h3>
                  <p className="mt-1 text-sm text-[#8197a5] leading-relaxed">
                    Recognized by leading Protection &amp; Indemnity Clubs for disciplined evidence preservation and swift amicable settlements.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm tracking-tight transition-colors duration-200 shadow-sm hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084681] whitespace-nowrap shrink-0"
              >
                Appoint TIPIC
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
