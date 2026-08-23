import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layout,
  Server,
  Database,
  BarChart3,
  Wrench,
  CheckCircle2,
  Flame,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { SectionHeader } from '../components/common/SectionHeader';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-5 h-5" />;
      case 'Server':
        return <Server className="w-5 h-5" />;
      case 'Database':
        return <Database className="w-5 h-5" />;
      case 'BarChart3':
        return <BarChart3 className="w-5 h-5" />;
      case 'Wrench':
        return <Wrench className="w-5 h-5" />;
      default:
        return <Layout className="w-5 h-5" />;
    }
  };

  const displayedCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Bagian / Judul Section */}
        <SectionHeader
          badgeText="KEAHLIAN & TEKNOLOGI"
          title="Technical Skills &"
          highlightedWord="Kompetensi Utama"
          subtitle="Pengelompokan teknologi yang saya kuasai dan terapkan dalam pengembangan sistem web, analisis data, dan machine learning."
        />

        {/* Tab Filter Kategori Keahlian */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 border cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-600/20'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Semua Kategori
          </button>

          {SKILL_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? 'bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-600/20'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {getCategoryIcon(cat.icon)}
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Grid Kartu Keahlian */}
        <div className="space-y-10">
          <AnimatePresence mode="wait">
            {displayedCategories.map((category) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="rounded-3xl bg-slate-50/70 border border-slate-200/90 p-6 sm:p-8 space-y-6 shadow-soft-sm"
              >
                {/* Header Judul & Deskripsi Kategori */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-sky-100 text-sky-700 border border-sky-200">
                      {getCategoryIcon(category.icon)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {category.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-slate-600 font-semibold bg-white px-3 py-1 rounded-full border border-slate-200">
                    {category.skills.length} Teknologi
                  </span>
                </div>

                {/* Grid Kartu Skill & Bilah Kemahiran */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-soft-sm hover:border-sky-400 hover:shadow-md transition-all space-y-3 group"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-sky-600 shrink-0" />
                          <span className="font-bold text-sm text-slate-800 group-hover:text-sky-700 transition-colors">
                            {skill.name}
                          </span>
                        </div>
                        {skill.isPopular && (
                          <span
                            title="Teknologi Utama / Sering Digunakan"
                            className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-mono font-semibold"
                          >
                            <Flame size={11} className="text-amber-600" />
                            Core
                          </span>
                        )}
                      </div>

                      {/* Bilah Indikator Tingkat Kemahiran */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] text-slate-500 font-medium">
                          <span>{skill.tag}</span>
                          <span className="font-mono text-sky-700 font-bold">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-sky-500 to-indigo-600 rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
};
