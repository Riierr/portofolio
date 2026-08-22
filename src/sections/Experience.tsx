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
        return <Briefcase className="w-4 h-4 text-sky-700" />;
      case 'education':
        return <GraduationCap className="w-4 h-4 text-amber-700" />;
      default:
        return <Briefcase className="w-4 h-4 text-sky-700" />;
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
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <SectionHeader
          badgeText="PENGALAMAN & PENDIDIKAN"
          title="Rekam Jejak &"
          highlightedWord="Pengalaman Profesional"
          subtitle="Pengalaman magang nasional di instansi pemerintah dan riwayat akademik di bidang Teknik Informatika."
        />

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Central Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-sky-400 via-blue-500 to-indigo-500 sm:-translate-x-1/2 opacity-30" />

          <div className="space-y-12 sm:space-y-14">
            {EXPERIENCES_DATA.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className={`relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Glowing Node Dot */}
                  <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 top-0 w-8 h-8 rounded-full bg-white border-2 border-sky-600 shadow-md flex items-center justify-center z-20">
                    <div className="w-2.5 h-2.5 rounded-full bg-sky-600 animate-pulse" />
                  </div>

                  {/* Left / Right Card Block */}
                  <div className="ml-12 sm:ml-0 sm:w-1/2 sm:px-8 w-full">
                    <div className="rounded-3xl p-6 sm:p-7 border border-slate-200 bg-slate-50/70 space-y-4 hover:border-sky-300 hover:bg-white hover:shadow-soft-xl transition-all shadow-soft-sm">
                      
                      {/* Header Info */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <Badge variant={getTypeBadgeVariant(exp.type)} size="sm">
                            <span className="flex items-center gap-1.5 capitalize font-bold">
                              {getTypeIcon(exp.type)}
                              {exp.type === 'internship' ? 'Magang Nasional' : 'Pendidikan S1'}
                            </span>
                          </Badge>
                          <div className="flex items-center gap-1.5 text-xs text-sky-800 font-mono font-bold bg-sky-50 px-2 py-0.5 rounded border border-sky-100">
                            <Calendar size={13} />
                            <span>{exp.period}</span>
                          </div>
                        </div>

                        <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                          {exp.title}
                        </h3>

                        <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-500 font-medium">
                          <span className="font-bold text-slate-700">
                            {exp.organization}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin size={12} className="text-slate-400" />
                            {exp.location}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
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
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {exp.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200"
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
