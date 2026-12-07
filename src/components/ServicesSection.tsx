import React, { useState } from 'react';
import {
  AlertTriangle,
  Syringe,
  Users,
  ClipboardCheck,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES, type ServiceItem } from '../data/tipicData';

interface ServicesSectionProps {
  onInspectService: (service: ServiceItem) => void;
}

const SERVICE_ICONS: Record<ServiceItem['icon'], (active: boolean) => React.ReactNode> = {
  pollution: (active) => (
    <AlertTriangle
      className={`w-14 h-14 stroke-[1.35] ${active ? 'text-white' : 'text-[#63c6e4]'}`}
      aria-hidden="true"
    />
  ),
  medical: (active) => (
    <Syringe
      className={`w-14 h-14 stroke-[1.35] ${active ? 'text-white' : 'text-[#63c6e4]'}`}
      aria-hidden="true"
    />
  ),
  stowaway: (active) => (
    <Users
      className={`w-14 h-14 stroke-[1.35] ${active ? 'text-white' : 'text-[#63c6e4]'}`}
      aria-hidden="true"
    />
  ),
  survey: (active) => (
    <ClipboardCheck
      className={`w-14 h-14 stroke-[1.35] ${active ? 'text-white' : 'text-[#63c6e4]'}`}
      aria-hidden="true"
    />
  ),
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onInspectService,
}) => {
  // Highlight Slot 2 ("Medical Assistance") by default to match template visual hierarchy
  const [activeId, setActiveId] = useState<string>('medical');

  const handleSelectService = (service: ServiceItem) => {
    setActiveId(service.id);
    onInspectService(service);
  };

  const staggerClasses = ['lg:mt-0', 'lg:mt-16', 'lg:mt-0', 'lg:mt-10'];

  return (
    <section id="services" className="py-12 lg:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sharp rectangular light-grey container matching original template */}
        <div className="relative bg-[#f7f8f9] rounded-none px-6 py-14 sm:px-10 lg:px-14 lg:py-20 overflow-hidden">
          {/* Subtle world map silhouette centered in background */}
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 1200 580" className="w-full max-w-[1100px] h-auto" fill="#8197a5">
              <path d="M68 112 L108 92 L152 88 L194 98 L224 84 L268 74 L318 82 L346 108 L368 134 L344 152 L318 158 L334 176 L310 198 L286 218 L272 246 L252 244 L238 228 L220 248 L226 276 L248 292 L262 308 L244 316 L218 294 L196 272 L176 238 L154 206 L142 178 L112 162 L78 144 Z" />
              <path d="M354 34 L418 22 L462 38 L452 72 L416 98 L382 108 L356 84 L348 56 Z" />
              <path d="M262 314 L302 312 L338 328 L378 362 L392 396 L372 436 L342 472 L318 518 L296 552 L280 546 L276 502 L272 452 L256 404 L248 358 Z" />
              <path d="M532 104 L568 68 L612 58 L632 76 L618 104 L594 118 L628 122 L646 142 L636 168 L608 178 L586 196 L576 184 L558 176 L544 192 L526 196 L510 184 L518 162 L536 152 L532 132 Z" />
              <path d="M512 214 L566 206 L614 214 L644 226 L662 256 L686 272 L674 304 L652 338 L644 382 L618 432 L592 454 L572 444 L558 398 L552 356 L536 322 L502 308 L484 276 L494 240 Z" />
              <path d="M642 122 L672 86 L728 66 L802 58 L884 62 L964 74 L1042 94 L1076 116 L1048 134 L1024 148 L1004 176 L978 192 L958 214 L942 248 L918 272 L898 296 L878 294 L872 264 L852 248 L832 262 L814 298 L798 308 L786 278 L770 250 L744 236 L712 248 L684 256 L664 232 L648 212 L636 184 L644 152 Z" />
              <path d="M944 388 L992 374 L1038 386 L1068 416 L1060 456 L1026 474 L984 468 L946 446 L934 416 Z" />
            </svg>
          </div>

          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-[#fe5624] mb-2">Services</p>
            <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl tracking-tight [text-wrap:balance]">
              Our Excellence Services
            </h2>
          </div>

          {/* 4-Column Staggered Service Tiles with subtle connecting sine arc */}
          <div className="relative z-10 mt-12 sm:mt-14">
            <svg
              viewBox="0 0 1000 180"
              className="hidden lg:block pointer-events-none absolute top-10 inset-x-12 w-[calc(100%-6rem)] h-36 text-[#dbdfe2]"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M40 50 C 180 40, 260 155, 380 140 C 500 125, 560 40, 660 45 C 770 50, 840 130, 960 115"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>

            <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-start">
              {SERVICES.map((service, idx) => {
                const isActive = activeId === service.id;
                return (
                  <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex flex-col items-center text-center ${staggerClasses[idx] ?? ''}`}
                  >
                    <motion.button
                      type="button"
                      onClick={() => handleSelectService(service)}
                      whileHover={{ y: -5 }}
                      whileTap={{ scale: 0.98 }}
                      aria-pressed={isActive}
                      aria-label={`View details for ${service.title}`}
                      className={`group w-40 h-40 sm:w-44 sm:h-44 rounded-none flex items-center justify-center transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084681] ${
                        isActive
                          ? 'bg-[#45bde4] shadow-[0_18px_40px_-10px_rgba(69,189,228,0.45)]'
                          : 'bg-white shadow-[0_14px_34px_-8px_rgba(8,70,129,0.08)] hover:shadow-[0_18px_40px_-10px_rgba(8,70,129,0.14)]'
                      }`}
                    >
                      {SERVICE_ICONS[service.icon](isActive)}
                    </motion.button>

                    <h3 className="mt-6 font-display font-bold text-lg text-[#084681] leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-2 text-xs sm:text-[13px] text-[#8197a5] leading-relaxed max-w-[230px]">
                      {service.shortDesc}
                    </p>

                    <button
                      type="button"
                      onClick={() => handleSelectService(service)}
                      className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-tight cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] rounded-none ${
                        isActive
                          ? 'text-[#fe5624] hover:text-[#d94317]'
                          : 'text-[#084681] hover:text-[#fe5624]'
                      }`}
                    >
                      <span>See more</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
