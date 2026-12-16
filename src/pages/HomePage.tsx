import React, { useState } from 'react';
import {
  GraduationCap,
  Maximize2,
  Minimize2,
  Music,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { APP_IDENTITY, MODULES_META } from '../data/modulesMeta';
import { ModuleId } from '../types/game';
import { useGame } from '../context/GameContext';
import { GroupScoreboard } from '../components/common/GroupScoreboard';
import { DeveloperModal } from '../components/common/DeveloperModal';
import { audioEngine } from '../utils/audio';

interface HomePageProps {
  onSelectModule: (id: ModuleId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectModule }) => {
  const { progress, audio, toggleBgmMute, toggleSfxMute } = useGame();
  const [devOpen, setDevOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleFullscreen = () => {
    audioEngine.playTap();
    if (!document.fullscreenElement) {
      document.documentElement
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gradient-to-br from-sky-100 via-amber-50 to-emerald-50 overflow-hidden select-none">
      {/* Header Identitas Mapel & Kontrol IFP */}
      <header className="shrink-0 px-5 sm:px-8 py-3 bg-white/90 backdrop-blur border-b-4 border-sky-200 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center text-3xl shadow-md">
            🧩
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-xs font-black uppercase">
                {APP_IDENTITY.subject} • {APP_IDENTITY.grade}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-black uppercase">
                {APP_IDENTITY.phase}
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-800 leading-tight mt-0.5">
              Elemen: {APP_IDENTITY.element}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              setDevOpen(true);
            }}
            className="h-12 px-4 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 text-amber-900 font-extrabold text-sm flex items-center gap-2 cursor-pointer transition-all"
          >
            <GraduationCap className="w-5 h-5" />
            <span>Pengembang & Info CP</span>
          </button>

          <button
            type="button"
            onClick={toggleBgmMute}
            className={`h-12 px-3 rounded-2xl border-2 flex items-center gap-1.5 font-bold text-sm cursor-pointer transition-all ${
              audio.bgmMuted
                ? 'bg-slate-100 border-slate-300 text-slate-400'
                : 'bg-violet-100 border-violet-300 text-violet-700'
            }`}
            title="Musik Latar"
          >
            <Music className="w-5 h-5" />
            <span className="hidden md:inline">{audio.bgmMuted ? 'Musik Off' : 'Musik On'}</span>
          </button>

          <button
            type="button"
            onClick={toggleSfxMute}
            className={`h-12 w-12 rounded-2xl border-2 flex items-center justify-center cursor-pointer transition-all ${
              audio.sfxMuted
                ? 'bg-slate-100 border-slate-300 text-slate-400'
                : 'bg-emerald-100 border-emerald-300 text-emerald-700'
            }`}
            title="Efek Suara"
          >
            {audio.sfxMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={handleFullscreen}
            className="h-12 w-12 rounded-2xl bg-sky-100 hover:bg-sky-200 border-2 border-sky-300 text-sky-700 flex items-center justify-center cursor-pointer transition-all"
            title="Layar Penuh IFP"
          >
            {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-5 sm:px-8 py-4 flex flex-col gap-4 max-w-7xl w-full mx-auto justify-between">
        {/* Papan Kelompok */}
        <GroupScoreboard />

        {/* 6 Modul Permainan */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 flex-1 items-stretch">
          {MODULES_META.map((mod) => {
            const doneCount = progress[mod.id]?.length ?? 0;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  onSelectModule(mod.id);
                }}
                className={`group rounded-3xl border-4 ${mod.borderColor} ${mod.bgLight} hover:bg-white p-4 sm:p-5 flex flex-col justify-between text-left shadow-md hover:shadow-xl active:scale-[0.98] transition-all cursor-pointer`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${mod.color} text-white flex items-center justify-center text-3xl sm:text-4xl shadow group-hover:scale-110 transition-transform`}
                  >
                    {mod.emoji}
                  </div>
                  <div className="flex items-center gap-1 bg-white/90 px-3 py-1 rounded-full border border-amber-200 shadow-sm">
                    {[1, 2, 3].map((lvl) => (
                      <Star
                        key={lvl}
                        className={`w-4 h-4 sm:w-5 sm:h-5 ${
                          lvl <= doneCount
                            ? 'fill-amber-400 text-amber-500'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-3">
                  <span className="text-xs font-black uppercase tracking-wider text-slate-500">
                    Misi {mod.number} • 3 Level
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-800 leading-tight">
                    {mod.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-bold text-slate-600 mt-1 line-clamp-2">
                    {mod.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer Identitas Pengembang */}
        <footer className="shrink-0 text-center py-1 text-xs sm:text-sm font-bold text-slate-500">
          Media Pembelajaran {APP_IDENTITY.subject} {APP_IDENTITY.grade} ({APP_IDENTITY.phase}) — Pengembang:{' '}
          <span className="text-slate-700 font-black">{APP_IDENTITY.developerFull}</span>
        </footer>
      </main>

      <DeveloperModal open={devOpen} onClose={() => setDevOpen(false)} />
    </div>
  );
};
