import React, { useRef, useState } from 'react';
import { LifeBuoy, Clock, ClipboardList, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ADVANTAGES, type AdvantageItem } from '../data/tipicData';
import { toggleAccordionItem } from '../utils/tipicLogic';
import { MagneticButton } from './MagneticButton';

interface AdvantagesSectionProps {
  onOpenContact: () => void;
}

const ChartGrowthIcon = (
  <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#63c6e4]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 20h18" />
    <rect x="5" y="13" width="3" height="7" rx="0.5" />
    <rect x="10.5" y="9" width="3" height="11" rx="0.5" />
    <rect x="16" y="5" width="3" height="15" rx="0.5" />
    <path d="M5 10l5-3 4 1.5L19.5 3.5" />
    <path d="M17 3.5h2.5V6" />
  </svg>
);

const ICON_MAP: Record<AdvantageItem['icon'], React.ReactNode> = {
  lifebuoy: <LifeBuoy className="w-6 h-6 text-[#63c6e4]" strokeWidth={1.6} aria-hidden="true" />,
  clock: <Clock className="w-6 h-6 text-[#63c6e4]" strokeWidth={1.6} aria-hidden="true" />,
  chart: ChartGrowthIcon,
  clipboard: <ClipboardList className="w-6 h-6 text-[#63c6e4]" strokeWidth={1.6} aria-hidden="true" />,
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
  const mapParallaxY = useTransform(smoothProgress, [0, 1], [-16, 16]);

  return (
    <section ref={sectionRef} className="relative py-16 sm:py-20 lg:py-24 bg-white overflow-hidden">
      {/* Subtle continental world map backdrop matching original template */}
      <motion.div
        style={{ y: mapParallaxY }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045] will-change-transform"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1200 580" className="w-full max-w-[1440px] h-auto" fill="#8197a5">
          {/* North America & Central America */}
          <path d="M68 112 L108 92 L152 88 L194 98 L224 84 L268 74 L318 82 L346 108 L368 134 L344 152 L318 158 L334 176 L310 198 L286 218 L272 246 L252 244 L238 228 L220 248 L226 276 L248 292 L262 308 L244 316 L218 294 L196 272 L176 238 L154 206 L142 178 L112 162 L78 144 Z" />
          {/* Greenland & Northern Islands */}
          <path d="M354 34 L418 22 L462 38 L452 72 L416 98 L382 108 L356 84 L348 56 Z" />
          <path d="M274 42 L314 38 L332 58 L296 68 L268 58 Z" />
          {/* South America */}
          <path d="M262 314 L302 312 L338 328 L378 362 L392 396 L372 436 L342 472 L318 518 L296 552 L280 546 L276 502 L272 452 L256 404 L248 358 Z" />
          {/* UK & Ireland */}
          <path d="M498 122 L514 114 L520 134 L506 146 L496 140 Z" />
          <path d="M482 132 L492 128 L494 140 L482 142 Z" />
          {/* Europe & Scandinavia */}
          <path d="M532 104 L568 68 L612 58 L632 76 L618 104 L594 118 L628 122 L646 142 L636 168 L608 178 L586 196 L576 184 L558 176 L544 192 L526 196 L510 184 L518 162 L536 152 L532 132 Z" />
          {/* Africa & Madagascar */}
          <path d="M512 214 L566 206 L614 214 L644 226 L662 256 L686 272 L674 304 L652 338 L644 382 L618 432 L592 454 L572 444 L558 398 L552 356 L536 322 L502 308 L484 276 L494 240 Z" />
          <path d="M662 384 L676 376 L678 410 L664 418 L658 402 Z" />
          {/* Eurasia, Middle East, India, Russia, East & SE Asia */}
          <path d="M642 122 L672 86 L728 66 L802 58 L884 62 L964 74 L1042 94 L1076 116 L1048 134 L1024 148 L1004 176 L978 192 L958 214 L942 248 L918 272 L898 296 L878 294 L872 264 L852 248 L832 262 L814 298 L798 308 L786 278 L770 250 L744 236 L712 248 L684 256 L664 232 L648 212 L636 184 L644 152 Z" />
          {/* Japan & Maritime SE Asia */}
          <path d="M1006 164 L1022 156 L1026 184 L1008 198 L998 184 Z" />
          <path d="M884 316 L908 326 L924 344 L904 348 L882 334 Z" />
          <path d="M934 318 L964 314 L972 338 L948 346 L932 334 Z" />
          <path d="M978 292 L992 288 L996 312 L982 316 Z" />
          {/* Australia & New Zealand */}
          <path d="M944 388 L992 374 L1038 386 L1068 416 L1060 456 L1026 474 L984 468 L946 446 L934 416 Z" />
          <path d="M1088 468 L1104 456 L1110 478 L1092 492 Z" />
        </svg>
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:pr-6"
          >
            <p className="text-sm font-semibold text-[#fe5624] mb-3">Why TIPIC</p>
            <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl lg:text-[42px] leading-[1.18] tracking-tight [text-wrap:balance]">
              Why Should You Choose our Service, Here Are The Advantages Offer
            </h2>
            <p className="mt-5 text-[#8197a5] text-[15px] leading-relaxed max-w-md">
              Local expertise, fast response, and professional service, here&rsquo;s why leading maritime clients trust us.
            </p>
            <div className="mt-8">
              <MagneticButton
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm tracking-tight transition-colors duration-200 shadow-sm hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084681] whitespace-nowrap shrink-0"
              >
                Get A Free Quote
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Column: 4 Sharp Advantage Cards matching original template (all closed by default) */}
          <div className="lg:col-span-6 lg:pl-6 flex flex-col items-stretch lg:items-end">
            <div className="w-full lg:max-w-[475px] flex flex-col gap-3">
              {ADVANTAGES.map((adv, idx) => {
                const isSelected = selectedId === adv.id;
                const isHighlighted = selectedId ? isSelected : idx === 1;

                return (
                  <motion.button
                    key={adv.id}
                    type="button"
                    aria-expanded={isSelected}
                    onClick={() => setSelectedId((prev) => toggleAccordionItem(prev, adv.id))}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.995 }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className={`group relative w-full text-left rounded-none px-5 sm:px-6 py-5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] ${
                      isSelected
                        ? 'bg-white border border-[#63c6e4]/70 shadow-[0_18px_40px_-10px_rgba(8,70,129,0.12)] z-10'
                        : isHighlighted
                          ? 'bg-white border border-transparent shadow-[0_14px_38px_rgba(8,70,129,0.08)] hover:shadow-[0_18px_42px_rgba(8,70,129,0.12)] z-10'
                          : 'bg-white border border-[#e7e8e9] hover:border-[#63c6e4]/50 hover:shadow-[0_10px_28px_-10px_rgba(8,70,129,0.10)]'
                    }`}
                  >
                    <div className="relative flex items-start gap-4 sm:gap-5">
                      {/* Square light-blue icon tile */}
                      <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-none bg-[#edf6fb] flex items-center justify-center shrink-0 mt-0.5">
                        {ICON_MAP[adv.icon]}
                      </div>

                      <div className="relative min-w-0 flex-1 pt-0.5">
                        {/* Faint background numeral placed behind left edge of title, matching original template */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none select-none absolute -top-3.5 -left-1 font-display font-extrabold text-[46px] leading-none text-[#084681]/[0.045]"
                        >
                          {idx + 1}
                        </span>

                        <div className="relative flex items-center justify-between gap-2">
                          <h3
                            className={`font-display font-bold text-base sm:text-[17px] leading-snug transition-colors ${
                              isHighlighted
                                ? 'text-[#fe5624]'
                                : 'text-[#084681] group-hover:text-[#2a5f92]'
                            }`}
                          >
                            {adv.title}
                          </h3>

                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#8197a5] group-hover:text-[#63c6e4] transition-colors shrink-0 whitespace-nowrap">
                            <span>{isSelected ? 'Hide details' : 'More details'}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                isSelected ? 'rotate-180 text-[#63c6e4]' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </span>
                        </div>

                        <p className="relative mt-1 text-xs sm:text-[13px] text-[#8197a5] leading-relaxed">
                          {adv.subtitle}
                        </p>

                        <AnimatePresence initial={false}>
                          {isSelected && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="mt-3 pt-3 border-t border-[#e7e8e9] text-xs sm:text-sm space-y-1">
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
      </div>
    </section>
  );
};

