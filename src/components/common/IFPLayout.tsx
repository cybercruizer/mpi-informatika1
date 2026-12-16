import React, { useState } from 'react';
import {
  Home,
  Volume2,
  VolumeX,
  Music,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { audioEngine } from '../../utils/audio';
import { GroupScoreboard } from './GroupScoreboard';

interface IFPLayoutProps {
  title: string;
  emoji: string;
  level: number;
  totalLevels: number;
  onSelectLevel: (lvl: number) => void;
  completedLevels: number[];
  onBackHome: () => void;
  accentColorClass?: string;
  children: React.ReactNode;
}

export const IFPLayout: React.FC<IFPLayoutProps> = ({
  title,
  emoji,
  level,
  totalLevels,
  onSelectLevel,
  completedLevels,
  onBackHome,
  accentColorClass = 'bg-sky-500',
  children,
}) => {
  const { audio, toggleBgmMute, toggleSfxMute } = useGame();
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleFullscreen = () => {
    audioEngine.playTap();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-gradient-to-b from-sky-100 via-white to-amber-50 overflow-hidden select-none">
      {/* Top Bar */}
      <header className="h-20 shrink-0 px-4 sm:px-6 flex items-center justify-between gap-3 bg-white/90 backdrop-blur border-b-4 border-sky-200 shadow-sm z-20">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              onBackHome();
            }}
            className="h-14 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 active:scale-95 border-2 border-slate-300 flex items-center gap-2 font-extrabold text-slate-700 text-base sm:text-lg transition-all cursor-pointer"
          >
            <Home className="w-6 h-6" />
            <span className="hidden md:inline">Beranda</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className={`w-12 h-12 rounded-2xl ${accentColorClass} text-white flex items-center justify-center text-2xl shadow`}>
              {emoji}
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-black text-slate-800 leading-tight">
                {title}
              </h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                {Array.from({ length: totalLevels }, (_, i) => i + 1).map((lvl) => {
                  const isCurrent = lvl === level;
                  const isDone = completedLevels.includes(lvl);
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        audioEngine.playTap();
                        onSelectLevel(lvl);
                      }}
                      className={`px-3 py-0.5 rounded-full text-xs sm:text-sm font-extrabold border-2 transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-amber-400 border-amber-500 text-amber-950 scale-105 shadow-sm'
                          : isDone
                          ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                          : 'bg-slate-100 border-slate-300 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      Level {lvl} {isDone ? '★' : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Center/Right: Active Group Switcher + Audio + Fullscreen */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden lg:block">
            <GroupScoreboard compact />
          </div>

          <button
            type="button"
            onClick={() => {
              toggleBgmMute();
            }}
            className={`h-12 px-3 rounded-2xl border-2 flex items-center gap-1.5 font-bold text-sm transition-all cursor-pointer ${
              audio.bgmMuted
                ? 'bg-slate-100 border-slate-300 text-slate-400'
                : 'bg-violet-100 border-violet-300 text-violet-700'
            }`}
            title={audio.bgmMuted ? 'Nyalakan Backsound' : 'Matikan Backsound'}
          >
            <Music className="w-5 h-5" />
            <span className="hidden xl:inline">{audio.bgmMuted ? 'Musik Off' : 'Musik On'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              toggleSfxMute();
            }}
            className={`h-12 w-12 rounded-2xl border-2 flex items-center justify-center transition-all cursor-pointer ${
              audio.sfxMuted
                ? 'bg-slate-100 border-slate-300 text-slate-400'
                : 'bg-emerald-100 border-emerald-300 text-emerald-700'
            }`}
            title={audio.sfxMuted ? 'Nyalakan Efek Suara' : 'Matikan Efek Suara'}
          >
            {audio.sfxMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={handleFullscreen}
            className="h-12 w-12 rounded-2xl bg-sky-100 hover:bg-sky-200 border-2 border-sky-300 text-sky-700 flex items-center justify-center transition-all cursor-pointer"
            title="Layar Penuh (Fullscreen)"
          >
            {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Play Canvas */}
      <main className="flex-1 overflow-hidden p-4 sm:p-6 flex flex-col items-center justify-center relative ifp-canvas">
        {children}
      </main>
    </div>
  );
};
