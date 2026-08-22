import React from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, Github } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

interface ResumeDocumentProps {
  id?: string;
  className?: string;
}

export const ResumeDocument: React.FC<ResumeDocumentProps> = ({
  id = 'resume-pdf-template',
  className = '',
}) => {
  return (
    <div
      id={id}
      className={`bg-white text-slate-900 font-sans p-8 sm:p-10 max-w-[800px] mx-auto text-left leading-relaxed ${className}`}
      style={{ minHeight: '1050px' }}
    >
      {/* Header Section */}
      <div className="border-b-2 border-sky-600 pb-5 mb-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight uppercase">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-sm font-bold text-sky-700 mt-0.5">
              Fresh Graduate S1 Teknik Informatika | Web Developer & Data Enthusiast
            </p>
          </div>
          <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-300 bg-slate-950 shrink-0 hidden sm:block">
            <img
              src="/logo.jpg"
              alt="Logo MR"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Contact Info Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2 gap-x-4 mt-4 text-[11px] text-slate-700 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            <Mail size={13} className="text-sky-600 shrink-0" />
            <span className="truncate">{PERSONAL_INFO.email}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Phone size={13} className="text-sky-600 shrink-0" />
            <span>{PERSONAL_INFO.phone}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={13} className="text-sky-600 shrink-0" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Linkedin size={13} className="text-sky-600 shrink-0" />
            <span>linkedin.com/in/muharrirrajuddin911</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Github size={13} className="text-sky-600 shrink-0" />
            <span>github.com/Riierr</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Globe size={13} className="text-sky-600 shrink-0" />
            <span>portofolio-seven-gold-59.vercel.app</span>
          </div>
        </div>
      </div>

      {/* 1. Ringkasan Profesional */}
      <div className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 border-b border-slate-200 pb-1 mb-2">
          Ringkasan Profesional
        </h2>
        <p className="text-[11.5px] text-slate-700 leading-relaxed text-justify">
          {PERSONAL_INFO.shortBio} {PERSONAL_INFO.fullBio}
        </p>
      </div>

      {/* 2. Pendidikan */}
      <div className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 border-b border-slate-200 pb-1 mb-2">
          Pendidikan
        </h2>
        <div className="space-y-1">
          <div className="flex justify-between items-start text-xs font-bold text-slate-900">
            <span>Sarjana Komputer (S.Kom) — S1 Teknik Informatika</span>
            <span className="font-mono text-sky-700">IPK: 3.65 / 4.00</span>
          </div>
          <p className="text-[11px] text-slate-600 font-medium">
            Fokus: Rekayasa Perangkat Lunak, Data Mining, dan Pengembangan Sistem Web.
          </p>
          <p className="text-[11px] text-slate-700">
            <strong>Skripsi:</strong> "Implementasi Model Algoritma C4.5 untuk Klasifikasi Status Stunting di Kabupaten Aceh Utara"
          </p>
        </div>
      </div>

      {/* 3. Pengalaman Kerja & Magang */}
      <div className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 border-b border-slate-200 pb-1 mb-2">
          Pengalaman Kerja & Magang
        </h2>
        <div className="space-y-2">
          <div>
            <div className="flex justify-between items-baseline text-xs">
              <span className="font-bold text-slate-900">Peserta Magang Nasional</span>
              <span className="text-[11px] text-slate-500 font-medium">BPS Kabupaten Aceh Utara</span>
            </div>
            <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-[11px] text-slate-700">
              <li>Melakukan perekapan, validasi, dan pengolahan data statistik serta membantu pekerjaan administrasi instansi.</li>
              <li>Terlibat aktif dalam diskusi pengembangan sistem informasi dan digitalisasi proses internal.</li>
              <li>Mengembangkan konsep dan merancang ide website pengelolaan peserta magang (modul absensi, biodata, surat masuk/keluar).</li>
              <li>Menyusun dokumen perancangan awal sistem: User Persona, Problem Statement, Stakeholder Map, Flowchart, dan Solution Concept.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* 4. Proyek Unggulan & Riset */}
      <div className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 border-b border-slate-200 pb-1 mb-2">
          Proyek Unggulan & Portofolio
        </h2>
        <div className="space-y-2.5 text-[11px]">
          <div>
            <div className="flex justify-between items-baseline">
              <span className="font-bold text-slate-900 text-xs">
                1. Klasifikasi Status Stunting Menggunakan Algoritma C4.5
              </span>
              <span className="text-[10px] font-mono text-sky-700 font-semibold">Python | Scikit-learn | Streamlit</span>
            </div>
            <p className="text-slate-700 mt-0.5">
              Membangun model Decision Tree C4.5 untuk klasifikasi status gizi anak di Kab. Aceh Utara (atribut usia, BB, TB, jenis kelamin, IMT/IMD) dan evaluasi performa model menggunakan Confusion Matrix.
            </p>
          </div>

          <div>
            <div className="flex justify-between items-baseline">
              <span className="font-bold text-slate-900 text-xs">
                2. Sistem Informasi Pengelolaan Peserta Magang (BPS Aceh Utara)
              </span>
              <span className="text-[10px] font-mono text-sky-700 font-semibold">React | TypeScript | Laravel | MySQL</span>
            </div>
            <p className="text-slate-700 mt-0.5">
              Perancangan sistem informasi pengelolaan administrasi magang terpadu yang mencakup modul absensi mandiri, biodata peserta, serta pengelolaan arsip surat dinas secara digital.
            </p>
          </div>

          <div>
            <div className="flex justify-between items-baseline">
              <span className="font-bold text-slate-900 text-xs">
                3. Eksplorasi Data Science, Machine Learning & Forecasting
              </span>
              <span className="text-[10px] font-mono text-sky-700 font-semibold">Python | Pandas | K-Means | ARIMA | LSTM</span>
            </div>
            <p className="text-slate-700 mt-0.5">
              Implementasi analisis klasterisasi K-Means, pemodelan peramalan deret waktu (Forecasting) dengan ARIMA/LSTM, dan visualisasi data interaktif via Streamlit.
            </p>
          </div>
        </div>
      </div>

      {/* 5. Keahlian Teknis */}
      <div className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 border-b border-slate-200 pb-1 mb-2">
          Keahlian Teknis (Technical Skills)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-1.5 gap-x-4 text-[11px] text-slate-700">
          <div>
            <strong className="text-slate-900 font-semibold">Frontend:</strong> HTML5, CSS3, JavaScript, TypeScript, React.js, Tailwind CSS, Bootstrap
          </div>
          <div>
            <strong className="text-slate-900 font-semibold">Backend:</strong> PHP, Laravel, Node.js, Express.js, RESTful API
          </div>
          <div>
            <strong className="text-slate-900 font-semibold">Database:</strong> MySQL, PostgreSQL, ERD Design, SQL Query Optimization
          </div>
          <div>
            <strong className="text-slate-900 font-semibold">Data & ML:</strong> Python, Pandas, NumPy, Scikit-learn, Algoritma C4.5, K-Means, ARIMA, LSTM
          </div>
          <div className="sm:col-span-2">
            <strong className="text-slate-900 font-semibold">Tools & Platform:</strong> Git, GitHub, VS Code, Figma, Google Colab, Streamlit, Laragon
          </div>
        </div>
      </div>

      {/* 6. Soft Skills & Bahasa */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-sky-800 border-b border-slate-200 pb-1 mb-2">
          Soft Skills & Bahasa
        </h2>
        <div className="flex flex-wrap justify-between text-[11px] text-slate-700 gap-2">
          <div>
            <strong className="text-slate-900">Soft Skills:</strong> Problem Solving, Analisis Data Kritis, Kerja Sama Tim, Komunikasi Efektif, Manajemen Waktu, Adaptif.
          </div>
          <div>
            <strong className="text-slate-900">Bahasa:</strong> Bahasa Indonesia (Native), Bahasa Inggris (Technical Working Proficiency).
          </div>
        </div>
      </div>
    </div>
  );
};
