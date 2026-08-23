import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  Printer,
  CheckCircle,
  FileText,
  Sparkles,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  RefreshCw,
} from 'lucide-react';
import { ResumeDocument } from './ResumeDocument';
import { generateResumePdf } from '../../utils/generatePdf';
import { Button } from './Button';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [scale, setScale] = useState(1);
  const [fitMode, setFitMode] = useState<'screen' | 'width' | 'custom'>('width');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Fungsi kalkulasi skala otomatis agar dokumen pas sempurna di layar
  const calculateAutoFit = useCallback((mode: 'screen' | 'width') => {
    if (!scrollContainerRef.current) return;
    const containerWidth = scrollContainerRef.current.clientWidth;
    const containerHeight = scrollContainerRef.current.clientHeight;

    const docWidth = 794; // Standar lebar A4
    const docHeight = 1123; // Standar tinggi A4

    const horizontalPadding = window.innerWidth < 640 ? 20 : 48;
    const verticalPadding = 32;

    const availableWidth = Math.max(containerWidth - horizontalPadding, 260);
    const availableHeight = Math.max(containerHeight - verticalPadding, 300);

    const scaleByWidth = availableWidth / docWidth;
    const scaleByHeight = availableHeight / docHeight;

    if (mode === 'screen') {
      const optimalScale = Math.min(scaleByWidth, scaleByHeight, 1.0);
      setScale(Math.max(Number(optimalScale.toFixed(2)), 0.35));
    } else {
      const optimalScale = Math.min(scaleByWidth, 1.0);
      setScale(Math.max(Number(optimalScale.toFixed(2)), 0.35));
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      const initialMode = window.innerWidth < 768 ? 'width' : 'width';
      setFitMode(initialMode);

      const timer = setTimeout(() => {
        calculateAutoFit(initialMode);
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0;
        }
      }, 50);

      const handleResize = () => {
        if (fitMode !== 'custom') {
          calculateAutoFit(fitMode);
        }
      };

      window.addEventListener('resize', handleResize);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', handleResize);
      };
    }
  }, [isOpen, fitMode, calculateAutoFit]);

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

  const handleDownload = async () => {
    setIsGenerating(true);
    setDownloadSuccess(false);
    try {
      await generateResumePdf('resume-printable-area', 'CV_Muharrir_Rajuddin_SKom.pdf');
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (err) {
      console.error('Gagal membuat PDF:', err);
      alert('Terjadi kendala saat membuat PDF. Silakan coba lagi atau gunakan opsi tombol Cetak.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const toggleFitMode = () => {
    if (fitMode === 'width') {
      setFitMode('screen');
      calculateAutoFit('screen');
    } else {
      setFitMode('width');
      calculateAutoFit('width');
    }
  };

  const handleZoomChange = (delta: number) => {
    setFitMode('custom');
    setScale((prev) => {
      const next = Number((prev + delta).toFixed(2));
      return Math.min(1.5, Math.max(0.35, next));
    });
  };

  const resetToOriginal = () => {
    setFitMode('custom');
    setScale(1);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[99999] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
        {/* Latar Belakang Redup Penuh (Backdrop) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[99999]"
        />

        {/* Kontainer Utama Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ type: 'spring', damping: 28, stiffness: 350 }}
          className="relative w-full max-w-5xl h-[92vh] max-h-[92vh] bg-white rounded-2xl sm:rounded-3xl shadow-2xl border border-slate-200/90 z-[100000] flex flex-col overflow-hidden"
        >
          {/* 1. Header Bilah Aksi (Sticky Top) */}
          <div className="px-4 sm:px-6 py-3.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0 z-20">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-50 text-sky-700 border border-sky-200/80 shrink-0">
                <FileText size={20} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900 leading-tight">
                    Pratinjau Curriculum Vitae (PDF)
                  </h3>
                  <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono">
                    <Sparkles size={11} /> Standar ATS & A4
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tampilan di bawah sama persis dengan hasil cetak file PDF
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Tombol Paskan Layar / Lebar */}
              <button
                onClick={toggleFitMode}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold cursor-pointer transition-colors"
                title={fitMode === 'width' ? 'Paskan ke tinggi layar' : 'Paskan ke lebar layar'}
              >
                {fitMode === 'width' ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
                <span>{fitMode === 'width' ? 'Paskan Layar' : 'Paskan Lebar'}</span>
              </button>

              {/* Kontrol Zoom Persentase */}
              <div className="flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-lg p-0.5">
                <button
                  onClick={() => handleZoomChange(-0.1)}
                  className="p-1.5 hover:bg-slate-200/70 rounded text-slate-600 cursor-pointer"
                  title="Perkecil Tampilan"
                  aria-label="Perkecil Tampilan"
                >
                  <ZoomOut size={14} />
                </button>
                <button
                  onClick={resetToOriginal}
                  className="text-[10px] font-mono px-1.5 font-bold text-slate-700 hover:text-sky-700 cursor-pointer"
                  title="Klik untuk reset ke 100%"
                >
                  {Math.round(scale * 100)}%
                </button>
                <button
                  onClick={() => handleZoomChange(0.1)}
                  className="p-1.5 hover:bg-slate-200/70 rounded text-slate-600 cursor-pointer"
                  title="Perbesar Tampilan"
                  aria-label="Perbesar Tampilan"
                >
                  <ZoomIn size={14} />
                </button>
              </div>

              {/* Tombol Tutup X */}
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-950 transition-colors cursor-pointer ml-1"
                aria-label="Tutup pratinjau"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* 2. Area Pratinjau Dokumen CV (Scrollable Body) */}
          <div
            ref={scrollContainerRef}
            className="p-4 sm:p-8 overflow-y-auto overflow-x-auto flex-1 flex flex-col items-center justify-start bg-slate-200/80 select-none"
          >
            <div
              className="transition-transform duration-150 origin-top flex justify-center w-full"
              style={{
                transform: `scale(${scale})`,
                marginBottom: `${Math.max(0, (scale - 1) * 1100)}px`,
              }}
            >
              <ResumeDocument
                id="resume-printable-area"
                className="rounded-lg shadow-2xl shrink-0"
              />
            </div>
          </div>

          {/* 3. Footer Bilah Aksi Unduh (Sticky Bottom) */}
          <div className="px-4 sm:px-6 py-3.5 bg-white border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0 z-20">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>
                File Siap Cetak:{' '}
                <strong className="text-slate-900 font-mono text-[11.5px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                  CV_Muharrir_Rajuddin_SKom.pdf
                </strong>
              </span>
            </div>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
              >
                Tutup
              </button>

              <button
                onClick={handlePrint}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors cursor-pointer border border-slate-200"
                title="Cetak Dokumen atau Simpan via Print Browser"
              >
                <Printer size={15} />
                <span>Cetak (Print)</span>
              </button>

              <Button
                variant="primary"
                size="md"
                onClick={handleDownload}
                disabled={isGenerating}
                className="w-full sm:w-auto shadow-md hover:shadow-lg text-xs sm:text-sm font-bold bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white"
                leftIcon={
                  isGenerating ? (
                    <RefreshCw size={16} className="animate-spin" />
                  ) : downloadSuccess ? (
                    <CheckCircle size={16} className="text-emerald-300" />
                  ) : (
                    <Download size={16} />
                  )
                }
              >
                {isGenerating
                  ? 'Sedang Memproses PDF...'
                  : downloadSuccess
                  ? 'Berhasil Disimpan ke Komputer! 🎉'
                  : 'Unduh & Simpan PDF ke Komputer'}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
