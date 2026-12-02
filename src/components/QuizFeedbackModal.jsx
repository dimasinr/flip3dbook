import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  BookOpen,
  ArrowRight,
  RotateCcw,
  HeartHandshake,
  Sparkles,
  X,
} from 'lucide-react';
import { playClickSound } from '../sound';
import jawabanBenarGif from '../assets/jawaban_benar.gif';
import jawabanSalahGif from '../assets/jawaban_salah.gif';

/**
 * QuizFeedbackModal
 * Modal pop-up interaktif 1 LAYAR PENUH (Fullscreen Viewport via React Portal)
 * yang muncul saat kuis selesai:
 * - isSuccess = true  -> menampilkan assets/jawaban_benar.gif
 * - isSuccess = false -> menampilkan assets/jawaban_salah.gif
 */
export default function QuizFeedbackModal({
  isSuccess = false,
  score = 0,
  subBabInfo,
  onReview,
  onNext,
  onRetry,
  onClose,
}) {
  // Prevent underlying page scrolling while modal is open
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const gifSrc = isSuccess ? jawabanBenarGif : jawabanSalahGif;
  const isPerfect = isSuccess && score >= 100;

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-md select-none animate-in fade-in duration-200 w-screen h-screen">
      <div className="relative w-full max-w-md bg-white rounded-3xl border-3 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] overflow-hidden flex flex-col z-10 animate-in zoom-in-95 duration-200 max-h-[95vh]">
        {/* Header Ribbon */}
        <div
          className={`text-white p-3 sm:p-4 flex items-center justify-between border-b-3 border-slate-900 ${
            isSuccess
              ? 'bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800'
              : 'bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-8 h-8 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-black border-2 border-slate-900 shadow-sm shrink-0">
              {isSuccess ? '🏆' : '🩺'}
            </span>
            <div className="min-w-0">
              <h3 className="text-xs sm:text-sm font-black tracking-tight leading-tight truncate">
                {isSuccess ? 'Selamat! Kuis Selesai' : 'Pesan dari Ns. Nur (Nakes UKS)'}
              </h3>
              <p className="text-[10px] text-amber-300 font-bold truncate">
                {subBabInfo?.title || 'Evaluasi Pemahaman Remaja'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span
              className={`text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full border shadow-sm ${
                isSuccess
                  ? 'bg-emerald-400 text-slate-950 border-emerald-200'
                  : 'bg-rose-500 text-white border-rose-300'
              }`}
            >
              {isPerfect ? 'Benar Semua!' : isSuccess ? `Skor ${score}` : 'Perlu Penguatan'}
            </span>
            {onClose && (
              <button
                onClick={() => {
                  playClickSound();
                  onClose();
                }}
                aria-label="Tutup pop-up"
                className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* GIF Animation Showcase (jawaban_benar.gif / jawaban_salah.gif) */}
        <div
          className={`relative border-b-2 border-slate-300 h-48 sm:h-56 overflow-hidden flex items-center justify-center p-2 ${
            isSuccess
              ? 'bg-gradient-to-b from-emerald-50 to-amber-50'
              : 'bg-gradient-to-b from-rose-50 to-slate-100'
          }`}
        >
          <img
            src={gifSrc}
            alt={isSuccess ? 'Animasi Jawaban Benar Semua' : 'Animasi Jawaban Salah'}
            className="max-h-full max-w-full w-auto h-full object-contain rounded-2xl drop-shadow-md"
          />

          {/* Floating score/status tag */}
          <div className="absolute bottom-2 left-2 right-2 pointer-events-none flex justify-center">
            <span
              className={`backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold px-3 py-1 rounded-full border shadow flex items-center gap-1.5 ${
                isSuccess
                  ? 'bg-emerald-800/90 border-emerald-300'
                  : 'bg-purple-900/90 border-purple-400'
              }`}
            >
              {isSuccess ? (
                <>
                  <Sparkles size={12} className="text-amber-300" />
                  <span>
                    {isPerfect
                      ? 'Skor 100/100 • Semua Jawaban Benar!'
                      : `Skor ${score}/100 • Pemahaman Sangat Baik!`}
                  </span>
                </>
              ) : (
                <>
                  <HeartHandshake size={12} className="text-amber-300" />
                  <span>Skor {score}/100 • Ns. Nur siap mendampingi belajarmu!</span>
                </>
              )}
            </span>
          </div>
        </div>

        {/* Comic Dialogue Speech Box & Actions */}
        <div className="p-3.5 sm:p-4 space-y-3 overflow-y-auto">
          <div
            className={`relative p-3 sm:p-3.5 rounded-2xl border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] text-slate-900 ${
              isSuccess ? 'bg-emerald-50' : 'bg-amber-50'
            }`}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <span className="px-2 py-0.5 rounded-full text-[9px] font-black uppercase bg-purple-600 text-white border border-slate-900 shadow-sm">
                Ns. Nur
              </span>
              <span className="text-[10px] font-bold text-slate-500">berkata:</span>
            </div>
            <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
              {isSuccess
                ? '"Keren banget! Semua jawabanmu sudah tepat dan kamu memahami materi ini dengan baik. Yuk lanjut ke bab selanjutnya!"'
                : '"Ups, pemahaman kamu masih kurang tepat nih! Jangan berkecil hati ya, belajar itu proses. Mau lanjut ke bab selanjutnya atau baca materinya lagi?"'}
            </p>
          </div>

          {/* Action Decision Buttons */}
          <div className="space-y-2 pt-1">
            {isSuccess ? (
              <>
                {/* Primary on Success: Lanjut ke Bab Selanjutnya */}
                <button
                  onClick={() => {
                    playClickSound();
                    onNext?.();
                  }}
                  className="w-full py-2.5 sm:py-3 px-3 bg-emerald-500 hover:bg-emerald-400 active:scale-98 text-slate-950 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] font-black text-xs sm:text-sm transition flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-emerald-700 flex items-center justify-center shrink-0">
                      <ArrowRight size={14} className="text-white" />
                    </div>
                    <div className="text-left">
                      <div className="leading-tight">Lanjut ke Bab Selanjutnya</div>
                      <div className="text-[10px] font-bold text-emerald-950">
                        Masuk ke Halaman {subBabInfo?.nextPage || 6}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] bg-slate-900 text-amber-300 px-2 py-0.5 rounded-md font-bold">
                    Lanjut
                  </span>
                </button>

                {/* Secondary on Success: Baca Materi Lagi */}
                <button
                  onClick={() => {
                    playClickSound();
                    onReview?.();
                  }}
                  className="w-full py-2 sm:py-2.5 px-3 bg-blue-600 hover:bg-blue-500 active:scale-98 text-white rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] font-black text-xs sm:text-sm transition flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-blue-800 flex items-center justify-center shrink-0">
                      <BookOpen size={14} className="text-amber-300" />
                    </div>
                    <div className="text-left">
                      <div className="leading-tight">Baca Materinya Lagi</div>
                      <div className="text-[10px] font-bold text-blue-200">
                        Ulas ulang dari Halaman {subBabInfo?.startPage || 1}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] bg-blue-700 px-2 py-0.5 rounded-md font-bold">
                    Ulas Bab
                  </span>
                </button>
              </>
            ) : (
              <>
                {/* Option 1 on Fail: Baca Materi Lagi */}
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

                {/* Option 2 on Fail: Lanjut ke Bab Selanjutnya */}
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
              </>
            )}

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
