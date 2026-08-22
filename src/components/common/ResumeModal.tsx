import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Printer, CheckCircle, FileText } from 'lucide-react';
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
      alert('Terjadi kendala saat membuat PDF. Silakan coba lagi atau gunakan tombol Cetak.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-2xl z-10 my-auto max-h-[92vh] flex flex-col"
        >
          {/* Header Action Bar */}
          <div className="px-6 py-4 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-sky-50 text-sky-700 border border-sky-200">
                <FileText size={18} />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Preview Curriculum Vitae (PDF)
                </h3>
                <p className="text-xs text-slate-500">
                  Format Standar ATS & Profesional siap kirim
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={handleDownload}
                disabled={isGenerating}
                leftIcon={
                  isGenerating ? (
                    <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : downloadSuccess ? (
                    <CheckCircle size={15} className="text-emerald-300" />
                  ) : (
                    <Download size={15} />
                  )
                }
              >
                {isGenerating ? 'Memproses PDF...' : downloadSuccess ? 'PDF Terunduh!' : 'Download PDF'}
              </Button>

              <button
                onClick={handlePrint}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 text-xs flex items-center gap-1.5 font-semibold transition-colors cursor-pointer"
                title="Cetak CV"
              >
                <Printer size={15} />
                <span className="hidden sm:inline">Cetak</span>
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
                aria-label="Tutup preview"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Body Preview with Scroll */}
          <div className="p-4 sm:p-8 overflow-y-auto flex-1 flex justify-center bg-slate-200/60">
            <div className="shadow-xl rounded-xl overflow-hidden w-full max-w-[800px] border border-slate-300">
              <ResumeDocument id="resume-printable-area" />
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
