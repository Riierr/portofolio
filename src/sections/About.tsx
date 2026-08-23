import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  GraduationCap,
  Code2,
  FolderGit2,
  Cpu,
  Layers,
  BarChart,
  Lightbulb,
  Award,
  Building2,
  FileText,
} from 'lucide-react';
import { PERSONAL_INFO, STATS_DATA } from '../data/portfolioData';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { ResumeModal } from '../components/common/ResumeModal';

export const About: React.FC = () => {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  const getStatIcon = (name: string) => {
    switch (name) {
      case 'FolderGit2':
        return <FolderGit2 className="text-sky-600 w-6 h-6" />;
      case 'Cpu':
        return <Cpu className="text-indigo-600 w-6 h-6" />;
      case 'GraduationCap':
        return <GraduationCap className="text-amber-600 w-6 h-6" />;
      case 'Code2':
        return <Code2 className="text-purple-600 w-6 h-6" />;
      default:
        return <Award className="text-sky-600 w-6 h-6" />;
    }
  };

  const keyStrengths = [
    {
      icon: <Layers className="text-sky-600 w-5 h-5" />,
      title: 'Web Development & Sistem',
      desc: 'Mampu membangun antarmuka web interaktif (React, TypeScript, Tailwind) dan backend arsitektur (PHP Laravel, Node.js, MySQL).',
    },
    {
      icon: <BarChart className="text-indigo-600 w-5 h-5" />,
      title: 'Data Analysis & Machine Learning',
      desc: 'Mengolah data menggunakan Python, Pandas, dan Scikit-learn serta menerapkan algoritma klasifikasi C4.5, K-Means, dan Forecasting.',
    },
    {
      icon: <Building2 className="text-emerald-600 w-5 h-5" />,
      title: 'Pengalaman Magang BPS',
      desc: 'Terbiasa dengan perekapan data statistik, administrasi instansi, dan perancangan awal sistem informasi (flowchart, user persona).',
    },
    {
      icon: <Lightbulb className="text-purple-600 w-5 h-5" />,
      title: 'Passion for Learning',
      desc: 'Memiliki rasa ingin tahu yang tinggi, cepat beradaptasi dengan framework baru, dan selalu berorientasi pada penyelesaian masalah.',
    },
  ];

  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden bg-slate-50/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Bagian / Judul Section */}
        <SectionHeader
          badgeText="TENTANG SAYA"
          title="Mengenal Lebih Dekat"
          highlightedWord="Profil & Latar Belakang"
          subtitle="Fresh Graduate S1 Teknik Informatika yang berfokus pada integrasi Web Development dan Data Analysis untuk solusi digital yang efektif."
        />

        {/* Grid Konten Utama */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Kolom Kiri: Kartu Foto Profil */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              
              {/* Efek Gradasi Lembut Latar Belakang */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-sky-400/30 via-indigo-400/20 to-purple-400/30 rounded-3xl blur-xl opacity-70" />

              {/* Kontainer Kartu Profil */}
              <div className="relative rounded-3xl bg-white border border-slate-200 p-6 shadow-soft-xl space-y-6">
                
                {/* Foto Profil Wisuda */}
                <div className="relative mx-auto w-full aspect-[3/4] max-h-[380px] rounded-2xl overflow-hidden bg-slate-100 p-1 border border-slate-200 shadow-inner group">
                  <img
                    src="/profile.jpg"
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover object-top rounded-xl group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-60" />
                  
                  {/* Lencana Gelar Akademik Melayang */}
                  <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-xl bg-white/95 border border-slate-200 backdrop-blur-md flex items-center justify-center gap-2 shadow-md">
                    <GraduationCap size={18} className="text-amber-600" />
                    <span className="text-xs font-bold text-slate-800">
                      Muharrir Rajuddin, S.Kom 🎓
                    </span>
                  </div>
                </div>

                {/* Ringkasan Cepat Profil */}
                <div className="text-center space-y-1.5">
                  <h3 className="text-xl font-bold text-slate-900">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs text-sky-700 font-mono font-semibold">
                    {PERSONAL_INFO.role} (IPK 3.65)
                  </p>
                  <p className="text-xs text-slate-500">
                    {PERSONAL_INFO.location}
                  </p>
                </div>

                {/* Daftar Rincian Spesifikasi & Kualifikasi */}
                <div className="pt-4 border-t border-slate-100 space-y-2.5 text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Gelar Pendidikan:</span>
                    <span className="font-bold text-slate-900">Sarjana Komputer (S.Kom)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">IPK Kelulusan:</span>
                    <span className="font-bold text-sky-700">3.65 / 4.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Bidang Minat:</span>
                    <span className="font-semibold text-indigo-700">Web Dev & Data Science</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Kesiapan Kerja:</span>
                    <span className="font-bold text-emerald-700">Siap Segera (Immediate)</span>
                  </div>
                </div>

                {/* Tombol Download CV Langsung */}
                <div className="pt-3 border-t border-slate-100">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsResumeModalOpen(true)}
                    className="w-full text-xs font-bold"
                    leftIcon={<FileText size={15} />}
                  >
                    Pratinjau & Unduh CV (PDF)
                  </Button>
                </div>

              </div>
            </div>
          </motion.div>

          {/* Kolom Kanan: Narasi Biografi & Kekuatan Utama */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Menghubungkan <span className="text-gradient-primary">Web Development & Data Analysis</span> untuk Solusi Nyata
              </h3>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {PERSONAL_INFO.shortBio}
              </p>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {PERSONAL_INFO.fullBio}
              </p>
            </div>

            {/* Grid 4 Pilar Keahlian Utama */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {keyStrengths.map((strength, index) => (
                <div
                  key={index}
                  className="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-soft-sm hover:border-sky-300 hover:shadow-md transition-all space-y-2"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                      {strength.icon}
                    </div>
                    <h4 className="font-bold text-sm text-slate-900">
                      {strength.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {strength.desc}
                  </p>
                </div>
              ))}
            </div>

          </motion.div>
        </div>

        {/* Kartu Statistik & Pencapaian */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STATS_DATA.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-sm hover:border-sky-300 hover:shadow-md transition-all relative overflow-hidden group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 group-hover:border-sky-300 transition-colors">
                  {getStatIcon(stat.iconName)}
                </div>
                <span className="text-xs font-mono text-sky-800 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200/80 font-bold">
                  {stat.suffix}
                </span>
              </div>

              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-sm font-bold text-slate-800">
                  {stat.label}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed pt-1">
                  {stat.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Pratinjau & Unduh Dokumen CV PDF */}
        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />
      </div>
    </section>
  );
};

