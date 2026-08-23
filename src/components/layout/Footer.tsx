import React from 'react';
import { Github, Linkedin, Instagram, Mail, Heart, ArrowUpRight, Sparkles } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS, NAV_ITEMS } from '../../data/portfolioData';
import { Button } from '../common/Button';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="relative border-t border-slate-200 bg-white text-slate-600 overflow-hidden z-10">
      {/* Bagian Pre-Footer Call To Action (CTA) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="rounded-3xl bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          {/* Lingkaran dekoratif latar belakang */}
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-semibold backdrop-blur-md">
                <Sparkles size={14} className="text-yellow-300" />
                <span>Siap Kolaborasi & Rekrutmen</span>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Let's Build Something Great Together.
              </h3>
              <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
                Memiliki ide, project, atau peluang kolaborasi? Mari berdiskusi dan menciptakan solusi digital yang bermanfaat.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="secondary"
                size="lg"
                asAnchor
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="bg-white text-blue-700 hover:bg-blue-50 font-bold border-none shadow-lg"
              >
                Mulai Diskusi Sekarang
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Tautan Utama Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Profil & Bio Singkat */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-950 flex items-center justify-center shrink-0">
                <img
                  src="/logo.jpg"
                  alt="Logo Muharrir Rajuddin"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <span className="font-bold text-lg text-slate-900">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              {PERSONAL_INFO.tagline} Terbuka untuk peluang kerja di bidang Web Development, Data Analysis, Data Science, dan IT Solutions.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {SOCIAL_LINKS.map((link) => {
                const getIcon = () => {
                  if (link.platform === 'GitHub') return <Github size={18} />;
                  if (link.platform === 'LinkedIn') return <Linkedin size={18} />;
                  if (link.platform === 'Instagram') return <Instagram size={18} />;
                  if (link.platform === 'Email') return <Mail size={18} />;
                  return <ArrowUpRight size={18} />;
                };

                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Buka akun ${link.platform}`}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 hover:text-sky-600 hover:border-sky-300 hover:bg-sky-50 transition-all duration-200 shadow-xs"
                  >
                    {getIcon()}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navigasi Cepat */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-slate-600 hover:text-sky-600 transition-colors flex items-center gap-1.5 group font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-sky-600 transition-colors" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Detail Kontak */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Informasi Kontak
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <span className="block text-xs text-slate-400 font-semibold">Email:</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-slate-800 hover:text-sky-600 transition-colors font-mono text-xs"
                >
                  {PERSONAL_INFO.email}
                </a>
              </li>
              <li>
                <span className="block text-xs text-slate-400 font-semibold">Domisili:</span>
                <span className="text-slate-800 text-xs">{PERSONAL_INFO.location}</span>
              </li>
              <li>
                <span className="block text-xs text-slate-400 font-semibold">Pendidikan:</span>
                <span className="text-slate-800 text-xs font-medium">{PERSONAL_INFO.education}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Hak Cipta & Kredit Bagian Bawah */}
        <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} {PERSONAL_INFO.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed & Built with <Heart size={14} className="text-rose-500 fill-rose-500" /> using React, TypeScript & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};
