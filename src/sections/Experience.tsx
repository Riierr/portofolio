import React from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { EXPERIENCES_DATA } from '../data/portfolioData';
import { SectionHeader } from '../components/common/SectionHeader';
import { Badge } from '../components/common/Badge';

export const Experience: React.FC = () => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'internship':
        return <Briefcase className="w-3.5 h-3.5 text-sky-700" />;
      case 'education':
        return <GraduationCap className="w-3.5 h-3.5 text-amber-700" />;
      default:
        return <Briefcase className="w-3.5 h-3.5 text-sky-700" />;
    }
  };

  const getTypeBadgeVariant = (type: string): 'cyan' | 'amber' | 'slate' => {
    switch (type) {
      case 'internship':
        return 'cyan';
      case 'education':
        return 'amber';
      default:
        return 'slate';
    }
  };

  return (
    <section id="experience" className="relative py-20 sm:py-28 md:py-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <SectionHeader
          badgeText="PENGALAMAN & PENDIDIKAN"
          title="Rekam Jejak &"
          highlightedWord="Pengalaman Profesional"
          subtitle="Pengalaman magang nasional di instansi pemerintah dan riwayat akademik di bidang Teknik Informatika."
        />

        {/* Timeline & Card Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Central Line (Displayed on Desktop Screens) */}
          <div className="hidden sm:block absolute left-1/2 top-6 bottom-6 w-0.5 bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-500 -translate-x-1/2 opacity-30" />

          <div className="space-y-6 sm:space-y-14">
            {EXPERIENCES_DATA.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-center sm:items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Glowing Node Dot (Centered on Desktop) */}
                  <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 top-2 w-7 h-7 rounded-full bg-white border-2 border-sky-600 shadow-md items-center justify-center z-20">
                    <div className="w-2 h-2 rounded-full bg-sky-600 animate-pulse" />
                  </div>

                  {/* Card Container (Full width & perfectly centered on Mobile, Half-width on Desktop) */}
                  <div className="w-full sm:w-1/2 sm:px-6 md:px-8">
                    <div className="rounded-3xl p-5 sm:p-6 md:p-7 border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-sky-300 hover:shadow-soft-xl transition-all shadow-soft-sm space-y-4">
                      
                      {/* Top Badges */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
                        <Badge variant={getTypeBadgeVariant(exp.type)} size="sm">
                          <span className="flex items-center gap-1.5 capitalize font-bold">
                            {getTypeIcon(exp.type)}
                            {exp.type === 'internship' ? 'Magang Nasional' : 'Pendidikan S1'}
                          </span>
                        </Badge>
                        <div className="flex items-center gap-1 text-[11px] text-sky-800 font-mono font-bold bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-100">
                          <Calendar size={12} />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Header Title & Organization */}
                      <div className="space-y-1">
                        <h3 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 leading-snug">
                          {exp.title}
                        </h3>

                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs text-slate-600">
                          <span className="font-bold text-slate-800">
                            {exp.organization}
                          </span>
                          <span className="hidden sm:inline text-slate-300">•</span>
                          <span className="flex items-center gap-1 text-[11px] text-slate-500">
                            <MapPin size={12} className="text-slate-400 shrink-0" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed text-left">
                        {exp.description}
                      </p>

                      {/* Responsibilities Bullets */}
                      <div className="space-y-2 pt-2 border-t border-slate-200">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          Poin Kegiatan & Pencapaian:
                        </h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((resp, rIdx) => (
                            <li
                              key={rIdx}
                              className="text-xs text-slate-700 flex items-start gap-2.5 leading-relaxed"
                            >
                              <CheckCircle2 size={15} className="text-sky-600 shrink-0 mt-0.5" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Chips */}
                      {exp.technologies && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded bg-white text-slate-700 border border-slate-200 shadow-2xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
