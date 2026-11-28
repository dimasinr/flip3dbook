import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Model3DCharacter from './Model3DCharacter';
import { BookOpen, ArrowRight, RotateCcw, HeartHandshake } from 'lucide-react';
import { playClickSound } from '../sound';

/**
 * QuizFeedbackModal
 * Modal pop-up interaktif 1 LAYAR PENUH (Fullscreen Viewport via React Portal)
 * yang muncul saat kuis dijawab salah semua atau nilainya kurang.
 * Menampilkan animasi 3D Ns. Nur (nur_nurse.glb) dengan pilihan:
 * 1. Baca materi lagi (kembali ke awal sub-bab ini)
 * 2. Lanjut ke bab selanjutnya (maju ke sub-bab berikutnya)
 * 3. Coba lagi kuis ini (reset kuis)
 */
export default function QuizFeedbackModal({
  subBabInfo,
  onReview,
  onNext,
  onRetry,
}) {
  // Prevent underlying page scrolling while modal is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-md select-none animate-in fade-in duration-200 w-screen h-screen">
      <div className="relative w-full max-w-md bg-white rounded-3xl border-3 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] overflow-hidden flex flex-col z-10 animate-in zoom-in-95 duration-200">
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white p-3 sm:p-4 flex items-center justify-between border-b-3 border-slate-900">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-black border-2 border-slate-900 shadow-sm shrink-0">
              🩺
            </span>
            <div>
              <h3 className="text-xs sm:text-sm font-black tracking-tight leading-tight">
                Pesan dari Ns. Nur (Nakes UKS)
              </h3>
              <p className="text-[10px] text-amber-300 font-bold">
                {subBabInfo?.title || 'Evaluasi Pemahaman Remaja'}
              </p>
            </div>
          </div>
          <span className="text-[9px] font-black uppercase bg-rose-500 text-white px-2.5 py-0.5 rounded-full border border-rose-300 shadow-sm shrink-0">
            Perlu Penguatan
          </span>
        </div>

        {/* 3D Ns. Nur Model Showcase */}
        <div className="relative bg-slate-100 border-b-2 border-slate-300 h-48 sm:h-56 overflow-hidden">
          <Model3DCharacter
            characters={['nur']}
            characterState={{ nur: 'talking_pointing' }}
            cameraDistance={4.2}
            heightClass="h-full"
            interactiveOrbit={true}
          />

          {/* Floating encouragement tag */}
          <div className="absolute bottom-2 left-2 right-2 pointer-events-none flex justify-center">
            <span className="bg-purple-900/90 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold px-3 py-1 rounded-full border border-purple-400 shadow flex items-center gap-1.5">
              <HeartHandshake size={12} className="text-amber-300" />
              <span>Ns. Nur siap mendampingi belajarmu!</span>
            </span>
          </div>
        </div>

        {/* Comic Dialogue Speech Box */}
        <div className="p-3.5 sm:p-4 space-y-3">
          <div className="relative p-3 sm:p-3.5 bg-amber-50 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] text-slate-900">
            <div className="flex items-center gap-1.5 mb-1">
              <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-purple-600 text-white border border-slate-900 shadow-sm">
                Ns. Nur
              </span>
              <span className="text-[10px] font-bold text-slate-500">berkata:</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
              "Ups, pemahaman kamu masih kurang tepat nih! Jangan berkecil hati ya, belajar itu proses. Mau lanjut ke bab selanjutnya atau baca materinya lagi?"
            </p>
          </div>

          {/* Action Decision Buttons */}
          <div className="space-y-2 pt-1">
            {/* Option 1: Baca Materi Lagi */}
            <button
              onClick={() => {
                playClickSound();
                onReview?.();
              }}
              className="w-full py-2.5 sm:py-3 px-3 bg-blue-600 hover:bg-blue-500 active:scale-98 text-white rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] font-black text-xs sm:text-sm transition flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-blue-800 flex items-center justify-center shrink-0">
                  <BookOpen size={14} className="text-amber-300" />
                </div>
                <div className="text-left">
                  <div className="leading-tight">Baca Materinya Lagi</div>
                  <div className="text-[10px] font-bold text-blue-200">
                    Mulai ulang dari Halaman {subBabInfo?.startPage || 1}
                  </div>
                </div>
              </div>
              <span className="text-[10px] bg-blue-700 px-2 py-0.5 rounded-md font-bold">
                Ulas Bab
              </span>
            </button>

            {/* Option 2: Lanjut ke Bab Selanjutnya */}
            <button
              onClick={() => {
                playClickSound();
                onNext?.();
              }}
              className="w-full py-2.5 sm:py-3 px-3 bg-amber-400 hover:bg-amber-300 active:scale-98 text-slate-950 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] font-black text-xs sm:text-sm transition flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center shrink-0">
                  <ArrowRight size={14} className="text-slate-950" />
                </div>
                <div className="text-left">
                  <div className="leading-tight">Lanjut ke Bab Selanjutnya</div>
                  <div className="text-[10px] font-bold text-slate-700">
                    Masuk ke Halaman {subBabInfo?.nextPage || 6}
                  </div>
                </div>
              </div>
              <span className="text-[10px] bg-slate-900 text-amber-300 px-2 py-0.5 rounded-md font-bold">
                Lanjut
              </span>
            </button>

            {/* Option 3: Coba Lagi Kuis Ini */}
            <button
              onClick={() => {
                playClickSound();
                onRetry?.();
              }}
              className="w-full py-1.5 text-center text-xs font-bold text-slate-500 hover:text-slate-800 transition flex items-center justify-center gap-1.5"
            >
              <RotateCcw size={12} />
              <span>Coba Jawab Kuis Ini Sekali Lagi</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
}
