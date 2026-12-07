import React, { useRef, useState } from 'react';
import { Clock, Anchor, ShieldCheck, Scale, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ADVANTAGES, type AdvantageItem } from '../data/tipicData';
import { toggleAccordionItem } from '../utils/tipicLogic';
import { MagneticButton } from './MagneticButton';

interface AdvantagesSectionProps {
  onOpenContact: () => void;
}

const ICON_MAP: Record<AdvantageItem['icon'], React.ReactNode> = {
  clock: <Clock className="w-5 h-5 text-[#63c6e4]" aria-hidden="true" />,
  anchor: <Anchor className="w-5 h-5 text-[#63c6e4]" aria-hidden="true" />,
  shield: <ShieldCheck className="w-5 h-5 text-[#63c6e4]" aria-hidden="true" />,
  scale: <Scale className="w-5 h-5 text-[#63c6e4]" aria-hidden="true" />,
};

export const AdvantagesSection: React.FC<AdvantagesSectionProps> = ({ onOpenContact }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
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
  const mapParallaxY = useTransform(smoothProgress, [0, 1], [-18, 18]);

  return (
    <section ref={sectionRef} className="relative py-14 sm:py-16 lg:py-22 bg-white overflow-hidden">
      {/* Subtle global maritime world map silhouette with gentle scroll parallax */}
      <motion.div
        style={{ y: mapParallaxY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045] will-change-transform"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1200 560" className="w-full max-w-6xl h-auto" fill="#8197a5">
          {/* North America */}
          <path d="M120 95 L220 75 L295 105 L335 160 L290 215 L250 235 L235 280 L195 270 L170 225 L125 180 L95 135 Z" />
          {/* Greenland */}
          <path d="M365 45 L440 35 L465 80 L415 110 L370 90 Z" />
          {/* South America */}
          <path d="M250 305 L315 310 L365 365 L350 435 L305 510 L270 500 L265 420 L240 355 Z" />
          {/* Europe & Mediterranean */}
          <path d="M510 85 L595 75 L645 105 L630 155 L585 170 L535 165 L505 135 Z" />
          {/* Africa */}
          <path d="M505 185 L605 185 L665 245 L675 315 L630 415 L575 455 L540 385 L525 305 L485 250 Z" />
          {/* Asia */}
          <path d="M645 75 L820 65 L965 95 L1035 145 L1005 215 L930 245 L885 285 L830 275 L780 235 L710 230 L660 180 L640 130 Z" />
          {/* Southeast Asia Islands */}
          <path d="M885 310 L935 305 L955 335 L915 345 Z" />
          {/* Australia */}
          <path d="M935 370 L1035 365 L1075 415 L1045 470 L965 465 L925 420 Z" />
        </svg>
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-semibold text-[#63c6e4] mb-3">Why TIPIC</p>
            <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl lg:text-[40px] leading-[1.18] tracking-tight [text-wrap:balance]">
              Why Should You Choose our Services, Here Are The Advantages Offer
            </h2>
            <p className="mt-5 text-[#8197a5] text-base leading-relaxed max-w-lg">
              Local expertise, rapid port mobilization, and disciplined P&amp;I reporting—here is why leading maritime clubs and shipowners entrust their Tunisian port calls to TIPIC.
            </p>
            <div className="mt-8">
              <MagneticButton
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm tracking-tight transition-colors duration-200 shadow-sm hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084681] whitespace-nowrap shrink-0"
              >
                Request 24/7 Support
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Column: 4 Interactive Advantage Cards (all closed by default) */}
          <div className="lg:col-span-6 flex flex-col gap-3.5">
            {ADVANTAGES.map((adv, idx) => {
              const isSelected = selectedId === adv.id;
              return (
                <motion.button
                  key={adv.id}
                  type="button"
                  aria-expanded={isSelected}
                  onClick={() => setSelectedId((prev) => toggleAccordionItem(prev, adv.id))}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative overflow-hidden w-full text-left rounded-2xl p-5 transition-shadow duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] ${
                    isSelected
                      ? 'bg-white shadow-[0_16px_36px_-12px_rgba(8,70,129,0.18)] border border-[#63c6e4]/60'
                      : idx === 1
                        ? 'bg-white shadow-[0_14px_34px_-12px_rgba(8,70,129,0.12)] border border-[#dbdfe2]/50 hover:border-[#63c6e4]/50'
                        : 'bg-white shadow-[0_6px_22px_-10px_rgba(8,70,129,0.07)] border border-[#dbdfe2]/70 hover:border-[#63c6e4]/50 hover:shadow-[0_14px_30px_-12px_rgba(8,70,129,0.12)]'
                  }`}
                >
                  <div className="relative flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#63c6e4]/12 border border-[#63c6e4]/25 flex items-center justify-center shrink-0">
                      {ICON_MAP[adv.icon]}
                    </div>
                    <div className="relative min-w-0 flex-1">
                      {/* Faint background index numeral matching original mockup */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none select-none absolute -top-2 right-1 font-display font-extrabold text-5xl leading-none text-[#084681]/[0.045] group-hover:text-[#63c6e4]/[0.12] transition-colors"
                      >
                        {idx + 1}
                      </span>

                      <div className="relative flex items-center justify-between gap-3 pr-8">
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#084681]">
                          {adv.title}
                        </h3>
                      </div>
                      <p className="relative mt-1 text-sm text-[#8197a5] leading-relaxed">
                        {adv.subtitle}
                      </p>

                      <span className="relative mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2a5f92] group-hover:text-[#084681] transition-colors">
                        <span>{isSelected ? 'Hide details' : 'More details'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 text-[#63c6e4] transition-transform duration-200 ${
                            isSelected ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>

                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pt-3 border-t border-[#dbdfe2]/70 text-xs sm:text-sm text-[#2a5f92] space-y-1">
                              <p className="font-semibold text-[#084681]">{adv.metric}</p>
                              <p className="text-[#8197a5] leading-relaxed">{adv.detail}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
