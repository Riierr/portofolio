import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Check,
  Copy,
  Github,
  Linkedin,
  Instagram,
  Clock,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { SectionHeader } from '../components/common/SectionHeader';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Peluang Kerja / Rekrutmen',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    setIsSubmitting(true);

    // Simulasikan pengiriman pesan dengan jeda waktu jaringan
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Tampilkan efek animasi confetti perayaan
      try {
        confetti({
          particleCount: 75,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0284c7', '#2563eb', '#4f46e5', '#7c3aed'],
        });
      } catch (err) {
        // Tangani error secara hening jika confetti tidak didukung
      }

      setFormData({
        name: '',
        email: '',
        subject: 'Peluang Kerja / Rekrutmen',
        message: '',
      });

      setTimeout(() => {
        setIsSubmitted(false);
      }, 6000);
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header Bagian / Judul Section */}
        <SectionHeader
          badgeText="HUBUNGI SAYA"
          title="Mari Terhubung &"
          highlightedWord="Mulai Kolaborasi"
          subtitle="Memiliki ide, project, atau peluang kolaborasi? Mari berdiskusi dan menciptakan solusi digital yang bermanfaat."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* Kolom Kiri: Kartu Kontak Langsung & Tautan Cepat */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Kartu Status Kesiapan Kerja */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-soft-sm space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant="emerald" dot size="sm" className="font-bold">
                  Aktif & Siap Berkontribusi
                </Badge>
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Terbuka untuk Peluang Karir & Proyek
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Sebagai Fresh Graduate S1 Teknik Informatika (IPK 3.65), saya siap untuk posisi <strong>Junior Web Developer</strong>, <strong>Frontend / Backend Engineer</strong>, atau <strong>Data Analyst</strong> secara Full-time, On-site maupun Remote.
              </p>

              <div className="flex items-center gap-2 text-xs text-slate-500 font-mono pt-1">
                <Clock size={14} className="text-sky-600" />
                <span>Waktu respon rata-rata: &lt; 24 jam</span>
              </div>
            </div>

            {/* Panel Aksi Kontak Langsung */}
            <div className="space-y-3">

              {/* Panel Email dengan Tombol Salin */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-sm flex items-center justify-between group">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-sky-50 text-sky-700 border border-sky-200">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400 font-semibold">Kirim Email Langsung</span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-xs sm:text-sm font-bold text-slate-800 hover:text-sky-700 transition-colors font-mono"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-sky-700 transition-colors border border-slate-200 text-xs flex items-center gap-1 cursor-pointer font-semibold"
                  title="Salin Email"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={14} className="text-emerald-600" />
                      <span className="text-emerald-700 text-[11px]">Disalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span className="text-[11px]">Salin</span>
                    </>
                  )}
                </button>
              </div>

              {/* Panel WhatsApp */}
              <a
                href={PERSONAL_INFO.phone ? `https://wa.me/${PERSONAL_INFO.phone.replace(/[^0-9]/g, '')}` : '#'}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-sm flex items-center justify-between group block hover:border-emerald-300 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="block text-[11px] text-slate-400 font-semibold">WhatsApp Chat</span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition-colors font-mono">
                      {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-emerald-700 group-hover:translate-x-0.5 transition-transform font-bold">
                  Chat →
                </span>
              </a>

              {/* Panel Lokasi / Domisili */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-sm flex items-center gap-3.5">
                <div className="p-2.5 rounded-lg bg-purple-50 text-purple-700 border border-purple-200">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 font-semibold">Domisili</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

            </div>

            {/* Bilah Tautan Media Sosial */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-soft-sm space-y-2">
              <span className="text-xs font-bold text-slate-700 block">
                Temukan Saya di Platform Lain:
              </span>
              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.filter(l => l.platform !== 'Email' && l.platform !== 'WhatsApp').map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 px-2.5 rounded-xl bg-slate-50 hover:bg-sky-50 border border-slate-200 text-xs font-bold text-slate-700 hover:text-sky-700 hover:border-sky-200 transition-all flex items-center justify-center gap-1.5"
                  >
                    {link.platform === 'GitHub' && <Github size={14} />}
                    {link.platform === 'LinkedIn' && <Linkedin size={14} />}
                    {link.platform === 'Instagram' && <Instagram size={14} />}
                    <span>{link.platform}</span>
                  </a>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Kolom Kanan: Formulir Kontak */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl p-6 sm:p-8 border border-slate-200 bg-white shadow-soft-xl relative">

              {/* Notifikasi Pesan Berhasil Terkirim */}
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-3"
                >
                  <Sparkles size={20} className="text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-bold">Pesan Anda Berhasil Terkirim!</p>
                    <p className="text-xs text-emerald-800">Terima kasih telah menghubungi. Saya akan segera merespon pesan Anda secepatnya.</p>
                  </div>
                </motion.div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Input Nama Lengkap */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Nama Lengkap <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Masukkan nama Anda"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass-input text-sm text-slate-900 placeholder-slate-400"
                    />
                  </div>

                  {/* Input Alamat Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                      Alamat Email <span className="text-rose-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="nama@perusahaan.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass-input text-sm text-slate-900 placeholder-slate-400"
                    />
                  </div>
                </div>

                {/* Pemilih Subjek / Keperluan Pesan */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Tujuan Pesan / Subjek
                  </label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-input text-sm text-slate-900 bg-white cursor-pointer font-medium"
                  >
                    <option value="Peluang Kerja / Rekrutmen">Peluang Kerja (Full-time / Kontrak)</option>
                    <option value="Proyek Web Development">Proyek Web Development / Freelance</option>
                    <option value="Kolaborasi Riset & Data Science">Kolaborasi Riset & Analisis Data</option>
                    <option value="Diskusi Teknis / Networking">Diskusi Teknis & Networking</option>
                    <option value="Lainnya">Keperluan Lainnya</option>
                  </select>
                </div>

                {/* Area Teks Pesan */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Isi Pesan <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    placeholder="Tuliskan pesan, penawaran posisi, atau pertanyaan Anda di sini..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl glass-input text-sm text-slate-900 placeholder-slate-400 resize-none"
                  />
                </div>

                {/* Tombol Kirim Pesan */}
                <Button
                  variant="primary"
                  size="lg"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full shadow-md shadow-blue-500/20"
                  rightIcon={
                    isSubmitting ? (
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Send size={16} />
                    )
                  }
                >
                  {isSubmitting ? 'Mengirim Pesan...' : 'Kirim Pesan Sekarang'}
                </Button>
              </form>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
