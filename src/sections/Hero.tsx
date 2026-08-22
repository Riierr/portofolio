import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Send,
  Download,
  Terminal,
  Sparkles,
  Github,
  Linkedin,
  Instagram,
  Mail,
  ChevronDown,
  GraduationCap,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';

export const Hero: React.FC = () => {
  const { text: typedRole } = useTypewriter({
    words: PERSONAL_INFO.roles,
    typingSpeed: 70,
    deletingSpeed: 35,
    pauseDuration: 2000,
  });

  const handleScrollTo = (targetId: string) => {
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

  const handleDownloadCV = () => {
    const resumeText = `CURRICULUM VITAE - ${PERSONAL_INFO.name}\n${PERSONAL_INFO.education}\nEmail: ${PERSONAL_INFO.email}\nWhatsApp: ${PERSONAL_INFO.phone}\nGitHub: https://github.com/Riierr\nLinkedIn: https://www.linkedin.com/in/muharrirrajuddin911/\nInstagram: https://www.instagram.com/muharrir_rajuddin/\n\nPROFIL PROFESIONAL:\n${PERSONAL_INFO.shortBio}\n${PERSONAL_INFO.fullBio}\n\nKEAHLIAN UTAMA:\n- Frontend: HTML5, CSS3, JavaScript, TypeScript, React.js, Tailwind CSS, Bootstrap\n- Backend: PHP, Laravel, Node.js, Express.js, RESTful API\n- Database: MySQL, PostgreSQL\n- Data & ML: Python, Pandas, NumPy, Scikit-learn, Algoritma C4.5, K-Means, ARIMA, LSTM\n- Tools & Platform: Git, GitHub, VS Code, Figma, Google Colab, Streamlit, Laragon\n\nPENGALAMAN:\n1. Peserta Magang Nasional @ BPS (Badan Pusat Statistik) Kabupaten Aceh Utara\n   - Pengolahan data statistik dan administrasi.\n   - Perancangan konsep website sistem informasi peserta magang (absensi, biodata, surat masuk/keluar).\n2. Sarjana Komputer (S.Kom) - S1 Teknik Informatika (IPK 3.65)\n   - Skripsi: "Implementasi Model Algoritma C4.5 untuk Klasifikasi Status Stunting di Kabupaten Aceh Utara"`;
    
    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CV_${PERSONAL_INFO.name.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center justify-center lg:justify-start">
              <Badge variant="emerald" dot size="md" className="py-1.5 px-4 shadow-xs font-semibold">
                <span className="text-emerald-800">
                  {PERSONAL_INFO.status}
                </span>
              </Badge>
            </div>

            {/* Main Greeting & Name */}
            <div className="space-y-2">
              <p className="text-slate-500 text-sm sm:text-base font-semibold tracking-wide uppercase flex items-center justify-center lg:justify-start gap-2">
                <Sparkles size={16} className="text-sky-600" />
                Selamat Datang di Portofolio Resmi
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Halo, Saya{' '}
                <span className="text-gradient-primary block sm:inline">
                  {PERSONAL_INFO.name}
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-slate-700 pt-1">
                "{PERSONAL_INFO.headline}"
              </p>
            </div>

            {/* Rotating Typewriter Role */}
            <div className="h-12 sm:h-14 flex items-center justify-center lg:justify-start">
              <div className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-700 flex items-center">
                <span className="text-slate-500 mr-2">Saya seorang</span>
                <span className="text-sky-700 font-bold border-b-2 border-sky-500 pb-0.5 min-h-[32px] inline-flex items-center">
                  {typedRole}
                  <span className="w-[2.5px] h-5 sm:h-6 bg-sky-600 ml-1 animate-pulse" />
                </span>
              </div>
            </div>

            {/* Concise Bio */}
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {PERSONAL_INFO.tagline} {PERSONAL_INFO.shortBio}
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleScrollTo('projects')}
                rightIcon={<ArrowRight size={18} />}
              >
                Lihat Proyek Pilihan
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => handleScrollTo('contact')}
                leftIcon={<Send size={16} />}
              >
                Hubungi Saya
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={handleDownloadCV}
                leftIcon={<Download size={16} />}
              >
                Download CV
              </Button>
            </div>

            {/* Social Links & Quick Connect */}
            <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-600">
              <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">
                Terhubung Langsung:
              </span>
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((link) => {
                  const getIcon = () => {
                    if (link.platform === 'GitHub') return <Github size={18} />;
                    if (link.platform === 'LinkedIn') return <Linkedin size={18} />;
                    if (link.platform === 'Instagram') return <Instagram size={18} />;
                    if (link.platform === 'Email') return <Mail size={18} />;
                    return null;
                  };
                  const icon = getIcon();
                  if (!icon) return null;

                  return (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Link ${link.platform}`}
                      className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-sky-600 hover:border-sky-300 hover:bg-sky-50 shadow-xs transition-all hover:scale-105"
                    >
                      {icon}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Code Card Mockup & Avatar Preview */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Subtle Glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-sky-400/20 via-blue-500/20 to-indigo-500/20 rounded-3xl blur-xl opacity-70 pointer-events-none" />

              {/* Clean White Code Card */}
              <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-soft-xl overflow-hidden">
                
                {/* Editor Header */}
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 font-mono font-medium">
                    <Terminal size={14} className="text-sky-600" />
                    <span>MuharrirProfile.ts</span>
                  </div>
                  <div className="w-12 text-right">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-sky-100 text-sky-800 font-mono font-semibold">
                      TS
                    </span>
                  </div>
                </div>

                {/* Code Content */}
                <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed text-slate-800 space-y-1.5 overflow-x-auto bg-slate-900 text-slate-100 rounded-b-2xl">
                  <p>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-sky-300">developer</span>:{' '}
                    <span className="text-yellow-300">InformaticsGraduate</span> = {'{'}
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">name:</span>{' '}
                    <span className="text-emerald-300">'{PERSONAL_INFO.name}'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">degree:</span>{' '}
                    <span className="text-emerald-300">'S1 Teknik Informatika'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">gpa:</span>{' '}
                    <span className="text-amber-300 font-bold">3.65</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">skripsi:</span>{' '}
                    <span className="text-sky-200">'Model Algoritma C4.5'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">interests:</span> [
                  </p>
                  <p className="pl-8 text-sky-300">
                    'Web Development', 'Data Analysis', 'Machine Learning'
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    <span className="text-slate-400">internship:</span>{' '}
                    <span className="text-emerald-300">'BPS Kabupaten Aceh Utara'</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-slate-400">availableForHire:</span>{' '}
                    <span className="text-emerald-400">true</span>
                  </p>
                  <p>{'};'}</p>
                </div>

                {/* Card Footer Badge */}
                <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600 font-mono">
                  <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Status: Siap Berkontribusi
                  </span>
                  <span>IPK 3.65</span>
                </div>
              </div>

              {/* Floating Profile Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 px-3.5 py-2 rounded-xl bg-white border border-slate-200 shadow-md text-xs font-bold text-sky-800 flex items-center gap-2"
              >
                <GraduationCap size={16} className="text-sky-600" />
                <span>Sarjana Komputer (S.Kom)</span>
              </motion.div>

              {/* Floating Skill Badge */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-3 -right-3 px-3.5 py-2 rounded-xl bg-white border border-slate-200 shadow-md text-xs font-bold text-indigo-800 flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-indigo-600" />
                <span>Web Dev & Data Science</span>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Prompt */}
        <div className="mt-14 flex justify-center">
          <button
            onClick={() => handleScrollTo('about')}
            className="flex flex-col items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-700 transition-colors focus:outline-none group cursor-pointer"
            aria-label="Scroll ke Section About"
          >
            <span>Kenali Saya Lebih Dekat</span>
            <ChevronDown size={18} className="animate-bounce text-sky-600" />
          </button>
        </div>
      </div>
    </section>
  );
};
