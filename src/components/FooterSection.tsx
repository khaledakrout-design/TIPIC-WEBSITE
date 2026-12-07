import React from 'react';
import { Phone, Mail, MapPin, Linkedin, Globe, Compass } from 'lucide-react';
import { TipicLogo } from './TipicLogo';
import { MagneticButton } from './MagneticButton';

interface FooterSectionProps {
  onOpenContact: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onOpenContact }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer>
      {/* Pre-Footer Deep Maritime Night CTA Banner */}
      <section className="relative bg-[#031d38] overflow-hidden py-16 lg:py-20">
        {/* Subtle nautical grid & topographic lines */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-0 opacity-[0.09]" aria-hidden="true">
          <svg viewBox="0 0 1200 320" className="w-full h-full object-cover" fill="none">
            <path d="M-40 60 Q 300 180 680 70 T 1240 160" stroke="#63c6e4" strokeWidth="1.5" />
            <path d="M-40 140 Q 340 240 720 130 T 1240 220" stroke="#63c6e4" strokeWidth="1.5" />
            <path d="M-40 220 Q 380 300 760 200 T 1240 280" stroke="#63c6e4" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <h2 className="font-display font-bold text-white text-2xl sm:text-3xl lg:text-[34px] leading-[1.25] tracking-tight max-w-3xl [text-wrap:balance]">
            Professional response for pollution, towing, medical, and legal support —{' '}
            <span className="text-[#63c6e4]">
              a dedicated team standing ready to protect you.
            </span>
          </h2>

          <MagneticButton
            type="button"
            onClick={onOpenContact}
            className="self-start lg:self-auto px-7 py-3.5 rounded-none bg-white hover:bg-[#f1f4f6] text-[#084681] font-display font-bold text-sm tracking-tight shadow-lg transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] whitespace-nowrap shrink-0"
          >
            Contact Us
          </MagneticButton>
        </div>
      </section>

      {/* Main Structured Footer */}
      <div className="bg-[#f8f9fb] border-t border-[#edf0f3] pt-16 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#dbdfe2]">
            {/* Brand Summary */}
            <div className="lg:col-span-5">
              <TipicLogo variant="full" />
              <p className="mt-5 text-sm text-[#8197a5] leading-relaxed max-w-sm">
                As a leading P&amp;I correspondent in Tunisia, TIPIC delivers 24/7 rapid response, independent marine surveys, and trusted legal assistance across all Tunisian commercial ports.
              </p>
              <div className="mt-6 flex items-center gap-2.5">
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('home');
                  }}
                  aria-label="TIPIC Global Maritime Portal"
                  className="w-9 h-9 rounded-none border border-[#dbdfe2] bg-white hover:border-[#63c6e4] hover:bg-[#63c6e4] text-[#8197a5] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('services');
                  }}
                  aria-label="TIPIC Marine Services"
                  className="w-9 h-9 rounded-none bg-[#63c6e4] hover:bg-[#4db7d8] text-white flex items-center justify-center transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('projects');
                  }}
                  aria-label="TIPIC Port Coverage"
                  className="w-9 h-9 rounded-none border border-[#dbdfe2] bg-white hover:border-[#63c6e4] hover:bg-[#63c6e4] text-[#8197a5] hover:text-white flex items-center justify-center transition-colors"
                >
                  <Compass className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Company Column */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-bold text-sm text-[#084681] mb-4">Company</h3>
              <ul className="space-y-2.5 text-sm text-[#8197a5]">
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('about');
                    }}
                    className="hover:text-[#084681] transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="hover:text-[#084681] transition-colors cursor-pointer"
                  >
                    Contact 24/7
                  </button>
                </li>
                <li>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('projects');
                    }}
                    className="hover:text-[#084681] transition-colors"
                  >
                    Featured Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('faq');
                    }}
                    className="hover:text-[#084681] transition-colors"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="#news"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('news');
                    }}
                    className="hover:text-[#084681] transition-colors"
                  >
                    News &amp; Circulars
                  </a>
                </li>
              </ul>
            </div>

            {/* Our Services Column */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-bold text-sm text-[#084681] mb-4">Our Services</h3>
              <ul className="space-y-2.5 text-sm text-[#8197a5]">
                <li>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('services');
                    }}
                    className="hover:text-[#084681] transition-colors"
                  >
                    P&amp;I Claims Handling
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('services');
                    }}
                    className="hover:text-[#084681] transition-colors"
                  >
                    Marine Surveys
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('services');
                    }}
                    className="hover:text-[#084681] transition-colors"
                  >
                    Crew &amp; Medical Aid
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('services');
                    }}
                    className="hover:text-[#084681] transition-colors"
                  >
                    Pollution &amp; Salvage
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('services');
                    }}
                    className="hover:text-[#084681] transition-colors"
                  >
                    Legal Assistance
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info Column */}
            <div className="lg:col-span-3">
              <h3 className="font-display font-bold text-sm text-[#084681] mb-4">Contact Info</h3>
              <ul className="space-y-3 text-sm text-[#8197a5]">
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#63c6e4] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#084681]">24/7 Emergency Dispatch</p>
                    <a
                      href="tel:+21671950741"
                      className="hover:text-[#084681] transition-colors tabular-nums"
                    >
                      +216 71 950 741 / 71 950 599
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#63c6e4] shrink-0 mt-0.5" aria-hidden="true" />
                  <a
                    href="mailto:contact@tipic.com.tn"
                    className="hover:text-[#084681] transition-colors"
                  >
                    contact@tipic.com.tn
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#63c6e4] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Immeuble Luxor 2, Rue 8300 Montplaisir, 1037 Tunis, Tunisia</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8197a5]">
            <p>Copyright © 2026 TIPIC · Tunisian International Protection &amp; Indemnity Correspondent</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={onOpenContact}
                className="hover:text-[#084681] transition-colors cursor-pointer"
              >
                24/7 Duty Desk
              </button>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('services');
                }}
                className="hover:text-[#084681] transition-colors"
              >
                Services
              </a>
              <a
                href="#faq"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('faq');
                }}
                className="hover:text-[#084681] transition-colors"
              >
                Port Coverage
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
