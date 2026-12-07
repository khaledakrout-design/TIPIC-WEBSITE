import React, { useState } from 'react';
import { Clock, Anchor, ShieldCheck, Scale, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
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

  return (
    <section className="relative py-14 sm:py-16 lg:py-20 bg-white overflow-hidden">
      {/* Subtle nautical topographic contour background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden="true">
        <svg viewBox="0 0 1200 500" className="w-full h-full object-cover" fill="none">
          <path d="M-50 120 Q 250 40 550 140 T 1250 100" stroke="#084681" strokeWidth="1.5" />
          <path d="M-50 200 Q 300 110 600 220 T 1250 190" stroke="#084681" strokeWidth="1.5" />
          <path d="M-50 280 Q 320 190 650 300 T 1250 270" stroke="#084681" strokeWidth="1.5" />
          <path d="M-50 360 Q 350 270 700 380 T 1250 350" stroke="#084681" strokeWidth="1.5" />
        </svg>
      </div>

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
                  className={`group w-full text-left rounded-2xl p-5 transition-shadow duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] ${
                    isSelected
                      ? 'bg-white shadow-[0_14px_34px_-12px_rgba(8,70,129,0.16)] border border-[#63c6e4]/60'
                      : 'bg-white shadow-[0_6px_24px_-10px_rgba(8,70,129,0.08)] border border-[#dbdfe2]/60 hover:border-[#63c6e4]/50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#63c6e4]/12 border border-[#63c6e4]/25 flex items-center justify-center shrink-0">
                      {ICON_MAP[adv.icon]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-display font-bold text-base sm:text-lg text-[#084681]">
                          {adv.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-sm text-[#8197a5] leading-relaxed">
                        {adv.subtitle}
                      </p>

                      <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2a5f92] group-hover:text-[#084681] transition-colors">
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
