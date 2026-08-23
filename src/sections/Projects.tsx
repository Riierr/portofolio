import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Eye, Sparkles, Layers } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { SectionHeader } from '../components/common/SectionHeader';
import { ProjectModal } from '../components/common/ProjectModal';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const Projects: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'web' | 'data'>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filterOptions = [
    { label: 'Semua Proyek', value: 'all' },
    { label: 'Web Development & Sistem', value: 'web' },
    { label: 'Data Science & Machine Learning', value: 'data' },
  ];

  const filteredProjects =
    filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === filter || (filter === 'web' && p.category === 'system'));

  const handleOpenModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <section id="projects" className="relative py-24 md:py-32 overflow-hidden bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Bagian / Judul Section */}
        <SectionHeader
          badgeText="PORTOFOLIO PROYEK"
          title="Project Pilihan &"
          highlightedWord="Riset Terapan"
          subtitle="Implementasi nyata dari perancangan sistem informasi berbasis web, penelitian klasifikasi data mining C4.5, dan eksplorasi machine learning."
        />

        {/* Navigasi Filter Kategori */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {filterOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setFilter(opt.value as any)}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all duration-200 border cursor-pointer ${
                filter === opt.value
                  ? 'bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-600/20'
                  : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Grid Kartu Proyek */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group rounded-3xl bg-white border border-slate-200 shadow-soft-sm overflow-hidden flex flex-col hover:border-sky-400 hover:shadow-soft-xl transition-all duration-300"
            >
              {/* Area Gambar Sampul Proyek */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent opacity-60" />

                {/* Lencana Kategori & Status */}
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <Badge variant="cyan" size="sm" dot className="bg-white/90 text-sky-800 border-white/90">
                    {project.category.toUpperCase()}
                  </Badge>
                  {project.featured && (
                    <Badge variant="amber" size="sm" className="bg-amber-100 text-amber-900 border-amber-200">
                      <Sparkles size={11} className="mr-1 inline text-amber-700" /> Unggulan
                    </Badge>
                  )}
                </div>

                {/* Lapisan Aksi Saat Hover */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 backdrop-blur-xs transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button
                    onClick={() => handleOpenModal(project)}
                    className="p-3 rounded-full bg-white text-sky-800 font-bold shadow-lg transition-transform hover:scale-110 flex items-center gap-1.5 text-xs px-4 cursor-pointer"
                  >
                    <Eye size={15} className="text-sky-600" />
                    <span>Lihat Detail Lengkap</span>
                  </button>
                </div>
              </div>

              {/* Konten Informasi Proyek */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <h3
                    onClick={() => handleOpenModal(project)}
                    className="text-lg font-bold text-slate-900 group-hover:text-sky-600 transition-colors cursor-pointer line-clamp-2"
                  >
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tag Teknologi yang Digunakan */}
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-md bg-sky-50 text-sky-800 border border-sky-100"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="text-[11px] font-mono px-2 py-1 rounded-md bg-slate-100 text-slate-500 font-semibold">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Tautan Aksi (Demo & Repositori) */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <div className="flex items-center gap-2">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 transition-colors"
                        >
                          <ExternalLink size={14} />
                          <span>Demo / Info</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors ml-3"
                        >
                          <Github size={14} />
                          <span>Repository</span>
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => handleOpenModal(project)}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-bold transition-colors cursor-pointer"
                    >
                      Detail →
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Komponen Modal Detail Proyek */}
        <ProjectModal
          project={selectedProject}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />

        {/* Banner Ajakan Eksplorasi GitHub */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16 p-8 rounded-3xl bg-white border border-slate-200 text-center max-w-3xl mx-auto space-y-4 shadow-soft-md"
        >
          <div className="inline-flex p-3 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600">
            <Layers size={24} />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
            Eksplorasi Kode & Repositori Terbuka
          </h3>
          <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            Seluruh repositori kode tugas akhir, skripsi algoritma C4.5, dan eksperimen analisis data saya kelola secara terstruktur di GitHub.
          </p>
          <div className="pt-2">
            <Button
              variant="outline"
              size="md"
              asAnchor
              href="https://github.com/Riierr"
              target="_blank"
              rel="noreferrer"
              leftIcon={<Github size={16} />}
            >
              Lihat GitHub @Riierr
            </Button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
