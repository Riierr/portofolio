import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Send } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../../data/portfolioData';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Button } from '../common/Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection(['hero', 'about', 'skills', 'projects', 'experience', 'contact'], 150);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    setIsMobileMenuOpen(false);

    // Jeda waktu agar animasi laci menu mobile selesai menutup sehingga kalkulasi posisi scroll akurat
    setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        const navHeight = 70;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }, 120);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3.5 bg-white/85 backdrop-blur-xl border-b border-slate-200/90 shadow-soft-sm'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Identitas Personal */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-11 h-11 rounded-xl overflow-hidden border border-slate-200 shadow-soft-sm bg-slate-950 transition-transform group-hover:scale-105 flex items-center justify-center shrink-0">
              <img
                src="/logo.jpg"
                alt="Logo Muharrir Rajuddin"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base sm:text-lg tracking-tight text-slate-900 flex items-center gap-1">
                {PERSONAL_INFO.nickname}
                <span className="text-sky-600">.dev</span>
              </span>
              <span className="text-[10px] text-slate-500 font-mono tracking-wider font-semibold">
                S1 INFORMATIKA (S.KOM)
              </span>
            </div>
          </a>

          {/* Menu Navigasi Desktop */}
          <nav className="hidden md:flex items-center gap-1 bg-white/80 p-1.5 rounded-full border border-slate-200/90 shadow-xs backdrop-blur-md">
            {NAV_ITEMS.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-4 py-2 text-xs lg:text-sm font-semibold rounded-full transition-all duration-200 ${
                    isActive
                      ? 'text-sky-700'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100/70'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavTab"
                      className="absolute inset-0 bg-sky-100/90 rounded-full border border-sky-200/80 shadow-xs"
                      transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                    />
                  )}
                  <span className="relative z-10">{item.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Tombol CTA Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              asAnchor
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              rightIcon={<Send size={14} />}
            >
              Hubungi Saya
            </Button>
          </div>

          {/* Tombol Buka/Tutup Menu Mobile */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-slate-950 hover:border-sky-400 transition-colors focus:outline-none shadow-xs"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Panel Menu Dropdown Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden border-b border-slate-200 bg-white/95 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-2 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = activeSection === sectionId;

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-bold transition-all cursor-pointer select-none active:scale-[0.99] touch-manipulation ${
                      isActive
                        ? 'bg-sky-50 text-sky-700 border border-sky-200 shadow-xs'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:bg-slate-100'
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && <Sparkles size={16} className="text-sky-600" />}
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100">
              <Button
                variant="primary"
                size="md"
                className="w-full"
                asAnchor
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                rightIcon={<Send size={15} />}
              >
                Hubungi Saya Sekarang
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
