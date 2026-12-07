import React from 'react';
import { motion } from 'motion/react';

const MARITIME_PARTNERS = [
  {
    name: 'MedClub P&I',
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M8 15c2.5-2.5 5.5-2.5 8 0s5.5 2.5 8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'NorthStar Mutual',
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
        <path d="M14 4l2.8 7.2L24 14l-7.2 2.8L14 24l-2.8-7.2L4 14l7.2-2.8L14 4z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'EuroMarine P&I',
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
        <path d="M5 9h18v7c0 5-4 8-9 9-5-1-9-4-9-9V9z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M10 14h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'Atlas Hull Assurance',
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="16" height="16" rx="4" stroke="currentColor" strokeWidth="2" />
        <path d="M10 18l4-8 4 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    name: 'Maghreb Maritime',
    mark: (
      <svg viewBox="0 0 28 28" className="w-6 h-6 shrink-0" fill="none" aria-hidden="true">
        <path d="M14 5v15M9 11h10M7 18c0 3.5 3.1 6 7 6s7-2.5 7-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export const PartnersStrip: React.FC = () => {
  return (
    <section
      aria-label="Trusted P&I Clubs and Maritime Partners"
      className="bg-white pt-10 sm:pt-14 pb-4"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-y border-[#dbdfe2]/80 py-7 sm:py-8">
          <div className="flex flex-wrap items-center justify-center lg:grid lg:grid-cols-5 gap-x-6 gap-y-4 sm:gap-8 lg:justify-items-center">
            {MARITIME_PARTNERS.map((partner, idx) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2.5 text-[#8197a5] hover:text-[#084681] transition-colors duration-200 select-none"
              >
                {partner.mark}
                <span className="font-display font-bold text-sm sm:text-base tracking-tight whitespace-nowrap">
                  {partner.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
