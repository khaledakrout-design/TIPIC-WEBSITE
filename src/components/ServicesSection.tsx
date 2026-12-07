import React, { useState } from 'react';
import {
  FileCheck2,
  ClipboardCheck,
  HeartPulse,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/tipicData';

interface ServicesSectionProps {
  onSelectServiceForContact: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceItem['icon'], (active: boolean) => React.ReactNode> = {
  claims: (active) => (
    <FileCheck2
      className={`w-10 h-10 stroke-[1.5] ${active ? 'text-white' : 'text-[#63c6e4]'}`}
      aria-hidden="true"
    />
  ),
  survey: (active) => (
    <ClipboardCheck
      className={`w-10 h-10 stroke-[1.5] ${active ? 'text-white' : 'text-[#63c6e4]'}`}
      aria-hidden="true"
    />
  ),
  medical: (active) => (
    <HeartPulse
      className={`w-10 h-10 stroke-[1.5] ${active ? 'text-white' : 'text-[#63c6e4]'}`}
      aria-hidden="true"
    />
  ),
  pollution: (active) => (
    <AlertTriangle
      className={`w-10 h-10 stroke-[1.5] ${active ? 'text-white' : 'text-[#63c6e4]'}`}
      aria-hidden="true"
    />
  ),
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForContact,
}) => {
  // Default highlighted card: Marine Surveys & Inspections (matching Home-TIPIC.png slot 2 highlight)
  const [activeId, setActiveId] = useState<string>('surveys');

  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[1];

  return (
    <section id="services" className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Soft Platinum-tinted container matching mockup */}
        <div className="bg-[#dbdfe2]/35 rounded-3xl px-4 py-10 sm:px-10 lg:px-14 lg:py-20">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-[#63c6e4] mb-2">Services</p>
            <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl tracking-tight [text-wrap:balance]">
              Our Excellence Services
            </h2>
          </div>

          {/* 4-Column Service Grid */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service, idx) => {
              const isActive = activeId === service.id;
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: isActive ? -6 : 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  whileHover={{ y: -8 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  aria-pressed={isActive}
                  className={`group text-center rounded-2xl p-7 transition-colors duration-300 flex flex-col items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084681] ${
                    isActive
                      ? 'bg-[#63c6e4] text-white shadow-[0_18px_38px_-10px_rgba(99,198,228,0.55)]'
                      : 'bg-white text-[#084681] shadow-[0_8px_24px_-12px_rgba(8,70,129,0.1)] hover:shadow-lg border border-transparent hover:border-[#63c6e4]/40'
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-20 h-20 rounded-xl flex items-center justify-center mb-5 transition-colors ${
                        isActive
                          ? 'bg-white/15 border border-white/25'
                          : 'bg-[#f8fafc] border border-[#dbdfe2]/70'
                      }`}
                    >
                      {SERVICE_ICONS[service.icon](isActive)}
                    </div>

                    <h3
                      className={`font-display font-bold text-lg leading-snug ${
                        isActive ? 'text-white' : 'text-[#084681]'
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-sm leading-relaxed ${
                        isActive ? 'text-white/90' : 'text-[#8197a5]'
                      }`}
                    >
                      {service.shortDesc}
                    </p>
                  </div>

                  <span
                    className={`mt-6 inline-flex items-center gap-1.5 text-xs font-semibold tracking-tight ${
                      isActive
                        ? 'text-white'
                        : 'text-[#084681] group-hover:text-[#2a5f92]'
                    }`}
                  >
                    See details
                    <ArrowRight
                      className={`w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 ${
                        isActive ? 'text-white' : 'text-[#63c6e4]'
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Interactive Scope Detail Panel for Active Service */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="mt-8 bg-white rounded-2xl p-5 sm:p-8 border border-[#dbdfe2]/80 shadow-sm"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold text-[#63c6e4] mb-1">
                    {activeService.responseTime}
                  </p>
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-[#084681]">
                    {activeService.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#8197a5] leading-relaxed">
                    {activeService.fullDesc}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-2.5">
                  <ul className="space-y-2">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#084681]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#63c6e4] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForContact(activeService.title)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#084681] hover:bg-[#2a5f92] text-white font-display font-semibold text-xs sm:text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] max-w-full text-center sm:whitespace-nowrap"
                    >
                      Instruct {activeService.title}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
