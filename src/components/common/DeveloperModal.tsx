import React from 'react';
import { Award, BookOpen, GraduationCap, RotateCcw, X } from 'lucide-react';
import { APP_IDENTITY } from '../../data/modulesMeta';
import { useGame } from '../../context/GameContext';
import { audioEngine } from '../../utils/audio';

interface DeveloperModalProps {
  open: boolean;
  onClose: () => void;
}

export const DeveloperModal: React.FC<DeveloperModalProps> = ({ open, onClose }) => {
  const { resetAllProgress } = useGame();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] border-4 border-sky-300 shadow-2xl max-w-2xl w-full p-6 sm:p-8 animate-pop-in flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-500 text-white flex items-center justify-center shadow">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800">
                Tentang Media & Pengembang
              </h2>
              <p className="text-sm font-bold text-sky-600">
                Informasi Mata Pelajaran & Panduan Guru
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              onClose();
            }}
            className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
            aria-label="Tutup"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Identitas Mapel & Fase */}
        <div className="bg-sky-50 border-2 border-sky-200 rounded-2xl p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-sky-800 font-black text-base">
            <BookOpen className="w-5 h-5" />
            <span>Identitas Pembelajaran</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
            <div className="bg-white rounded-xl p-2.5 border border-sky-100">
              <span className="text-xs text-slate-500 font-bold block">Mata Pelajaran</span>
              <span className="font-black text-slate-800">{APP_IDENTITY.subject}</span>
            </div>
            <div className="bg-white rounded-xl p-2.5 border border-sky-100">
              <span className="text-xs text-slate-500 font-bold block">Kelas / Fase</span>
              <span className="font-black text-slate-800">
                {APP_IDENTITY.grade} ({APP_IDENTITY.phase})
              </span>
            </div>
            <div className="bg-white rounded-xl p-2.5 border border-sky-100">
              <span className="text-xs text-slate-500 font-bold block">Elemen</span>
              <span className="font-black text-slate-800">{APP_IDENTITY.element}</span>
            </div>
          </div>
          <div className="bg-white rounded-xl p-3 border border-sky-100 mt-1">
            <span className="text-xs text-slate-500 font-bold block mb-1">
              Capaian Pembelajaran ({APP_IDENTITY.phase}):
            </span>
            <p className="text-sm font-semibold text-slate-700 leading-relaxed">
              &ldquo;{APP_IDENTITY.cp}&rdquo;
            </p>
          </div>
        </div>

        {/* Identitas Pengembang */}
        <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center shrink-0 shadow">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-700 block">
              Pengembang Media Pembelajaran
            </span>
            <p className="text-xl font-black text-slate-800">
              {APP_IDENTITY.developerName}
            </p>
            <p className="text-sm font-extrabold text-amber-800">
              {APP_IDENTITY.developerProgram}
            </p>
          </div>
        </div>

        {/* Pengaturan Guru */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              resetAllProgress();
            }}
            className="px-4 py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-200 text-rose-700 font-extrabold text-sm flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Semua Progres & Bintang</span>
          </button>

          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              onClose();
            }}
            className="px-6 py-2.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-black text-base cursor-pointer shadow"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
