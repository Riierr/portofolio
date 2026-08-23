import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Github, CheckCircle2, Sparkles } from 'lucide-react';
import { ProjectItem } from '../../types';
import { Button } from './Button';
import { Badge } from './Badge';

interface ProjectModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Latar Belakang Redup (Backdrop) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
          />

          {/* Kontainer Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-2xl z-10 my-auto max-h-[90vh] flex flex-col"
          >
            {/* Area Header / Gambar Sampul Proyek */}
            <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-slate-100 flex-shrink-0">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />

              {/* Tombol Tutup Modal */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/90 text-slate-700 hover:text-slate-950 hover:bg-white transition-colors shadow-md"
                aria-label="Tutup dialog"
              >
                <X size={20} />
              </button>

              {/* Lencana Kategori Proyek */}
              <div className="absolute bottom-4 left-6">
                <Badge variant="cyan" dot className="bg-white/90 text-sky-800 border-white/80">
                  {project.category.toUpperCase()} PROJECT
                </Badge>
              </div>
            </div>

            {/* Isi Konten Modal */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              {/* Sorotan Fitur & Pencapaian Utama */}
              <div className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-700 mb-3 flex items-center gap-2">
                  <Sparkles size={16} /> Fitur & Pencapaian Utama
                </h4>
                <ul className="space-y-2.5">
                  {project.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Daftar Teknologi / Tech Stack */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Teknologi yang Digunakan
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-semibold rounded-lg bg-sky-50 text-sky-800 border border-sky-200/80 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tombol Aksi (Demo & Repositori) */}
              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                {project.demoUrl && (
                  <Button
                    variant="primary"
                    size="md"
                    asAnchor
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    rightIcon={<ExternalLink size={16} />}
                  >
                    Kunjungi Demo / Info
                  </Button>
                )}
                {project.githubUrl && (
                  <Button
                    variant="secondary"
                    size="md"
                    asAnchor
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    leftIcon={<Github size={16} />}
                  >
                    Lihat Source Code
                  </Button>
                )}
                <Button variant="ghost" size="md" onClick={onClose} className="ml-auto">
                  Tutup
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
