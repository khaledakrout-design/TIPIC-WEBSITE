import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FAQS, IMAGES } from '../data/tipicData';
import { toggleAccordionItem } from '../utils/tipicLogic';
import { MaritimeImage } from './MaritimeImage';

export const FaqSection: React.FC = () => {
  // Match Home-TIPIC.png where item 2 ("Are you available 24/7?") starts open
  const [openId, setOpenId] = useState<string | null>('faq-2');

  const handleToggle = (id: string) => {
    setOpenId((prev) => toggleAccordionItem(prev, id));
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Smooth Accordion */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#63c6e4] mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl leading-[1.18] tracking-tight [text-wrap:balance]">
              Most Common Questions About Our Services
            </h2>

            <div className="mt-8 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openId === item.id;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.4, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className={`rounded-xl border transition-colors duration-200 ${
                      isOpen
                        ? 'bg-white border-[#63c6e4]/50 shadow-[0_10px_28px_-12px_rgba(8,70,129,0.14)]'
                        : 'bg-[#f8fafc] border-[#dbdfe2]/70 hover:border-[#63c6e4]/40'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggle(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] rounded-xl"
                    >
                      <span
                        className={`font-display font-semibold text-sm sm:text-base transition-colors ${
                          isOpen ? 'text-[#63c6e4]' : 'text-[#084681]'
                        }`}
                      >
                        {item.question}
                      </span>
                      <span
                        className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-transform duration-200 ${
                          isOpen ? 'text-[#63c6e4] rotate-180' : 'text-[#084681]'
                        }`}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`${item.id}-panel`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm text-[#8197a5] leading-relaxed">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Golden-Hour Port Terminal Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 h-[280px] sm:h-[380px] lg:h-auto lg:min-h-[480px]"
          >
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-xl">
              <MaritimeImage
                src={IMAGES.portSunset}
                alt="Mediterranean container port terminal with gantry cranes at golden hour"
                className="w-full h-full"
                objectPosition="center center"
                fallbackTitle="Tunisian Container Port Terminal"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
