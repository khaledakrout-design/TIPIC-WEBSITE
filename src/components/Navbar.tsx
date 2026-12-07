import React, { useEffect, useState } from 'react';
import { Clock, Phone, MapPin, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { TipicLogo } from './TipicLogo';
import { MagneticButton } from './MagneticButton';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
  { label: 'News', href: '#news' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
      const sectionIds = ['home', 'about', 'services', 'projects', 'faq', 'news'];
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Non-sticky top maritime dispatch bar matching mockup */}
      <div className="relative z-30 w-full bg-[#063665] text-white/90 text-[11px] sm:text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <span className="hidden md:inline-flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-3.5 h-3.5 text-[#63c6e4]" aria-hidden="true" />
              Mon–Fri 8 AM – 5 PM · 24/7 Emergency Duty
            </span>
            <a
              href="tel:+21671950741"
              className="inline-flex items-center gap-1.5 hover:text-[#63c6e4] transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-[#63c6e4] shrink-0" aria-hidden="true" />
              <span>+216 71 950 741</span>
              <span className="hidden sm:inline">/ 71 950 599</span>
            </a>
            <span className="hidden lg:inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#63c6e4]" aria-hidden="true" />
              Immeuble Luxor 2, Rue 8300 Montplaisir - 1037 Tunis
            </span>
          </div>
          <a
            href="mailto:contact@tipic.com.tn"
            className="text-white/85 hover:text-[#63c6e4] transition-colors whitespace-nowrap shrink-0 truncate"
          >
            contact@tipic.com.tn
          </a>
        </div>
      </div>

      {/* Full-width docked header on mobile (no peek-through gap), floating glassmorphic pill on md+ */}
      <header className="sticky top-0 md:top-3 z-40 md:-mb-20 md:pt-3 md:px-6 lg:px-8 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-6xl mx-auto md:rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'bg-white/98 backdrop-blur-md shadow-[0_10px_30px_-10px_rgba(8,70,129,0.2)] border-b md:border border-[#dbdfe2]/80'
              : 'bg-white/98 backdrop-blur-md shadow-[0_8px_24px_-8px_rgba(8,70,129,0.18)] border-b border-[#dbdfe2]/60 md:border-b-0'
          }`}
        >
          <div className="px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
            {/* Zone 1: Brand Crest + Wordmark */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#home');
              }}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] rounded-lg"
              aria-label="TIPIC Home"
            >
              <TipicLogo variant="header" />
            </a>

            {/* Zone 2: Centered 1-line Nav Links */}
            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-6 lg:gap-7"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.href.replace('#', '');
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] rounded ${
                      isActive
                        ? 'text-[#084681] font-semibold'
                        : 'text-[#8197a5] hover:text-[#084681]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#63c6e4] rounded-full"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
            <div className="flex items-center gap-3 shrink-0">
              <MagneticButton
                type="button"
                onClick={onOpenContact}
                className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-xs sm:text-sm tracking-tight transition-colors duration-200 shadow-sm hover:shadow-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084681]"
              >
                Contact 24/7
              </MagneticButton>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-[#084681] hover:bg-[#dbdfe2]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4]"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto md:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-white shadow-xl border border-[#dbdfe2] p-4"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href);
                    }}
                    className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#084681] hover:bg-[#dbdfe2]/35 transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenContact();
                  }}
                  className="mt-2 w-full py-3 px-4 rounded-xl bg-[#63c6e4] hover:bg-[#4db7d8] text-white font-display font-semibold text-sm transition-colors cursor-pointer"
                >
                  Contact 24/7
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
