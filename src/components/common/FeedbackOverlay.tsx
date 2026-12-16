import React from 'react';
import { ArrowRight, Home, RotateCcw, Star } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { audioEngine } from '../../utils/audio';

interface FeedbackOverlayProps {
  visible: boolean;
  level: number;
  totalLevels: number;
  message: string;
  onNextLevel: () => void;
  onReplay: () => void;
  onHome: () => void;
}

export const FeedbackOverlay: React.FC<FeedbackOverlayProps> = ({
  visible,
  level,
  totalLevels,
  message,
  onNextLevel,
  onReplay,
  onHome,
}) => {
  const { activeTeam } = useGame();

  if (!visible) return null;

  const hasNext = level < totalLevels;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] border-8 border-amber-300 shadow-2xl max-w-lg w-full p-8 text-center animate-pop-in flex flex-col items-center gap-5">
        <div className="flex items-center justify-center gap-3">
          <Star className="w-12 h-12 fill-amber-400 text-amber-500 animate-gentle-bounce" />
          <Star className="w-16 h-16 fill-amber-400 text-amber-500 animate-gentle-bounce" />
          <Star className="w-12 h-12 fill-amber-400 text-amber-500 animate-gentle-bounce" />
        </div>

        <div>
          <h2 className="text-3xl sm:text-4xl font-black text-emerald-600">
            Hebat Sekali!
          </h2>
          <p className="text-lg sm:text-xl font-bold text-slate-700 mt-2">
            {message}
          </p>
        </div>

        <div className={`px-5 py-3 rounded-2xl border-2 ${activeTeam.bgClass} ${activeTeam.borderClass} flex items-center gap-3`}>
          <span className="text-3xl">{activeTeam.emoji}</span>
          <div className="text-left">
            <p className={`text-sm font-extrabold ${activeTeam.colorClass}`}>
              {activeTeam.name} mendapat +1 Bintang!
            </p>
            <p className="text-xs font-bold text-slate-600">
              Total Bintang: {activeTeam.stars} ★
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 w-full mt-2">
          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              onReplay();
            }}
            className="h-14 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-300 text-slate-700 font-extrabold text-lg flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Ulangi</span>
          </button>

          {hasNext ? (
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                onNextLevel();
              }}
              className="h-14 px-7 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-black text-xl flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <span>Level {level + 1}</span>
              <ArrowRight className="w-6 h-6" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                audioEngine.playTap();
                onHome();
              }}
              className="h-14 px-7 rounded-2xl bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-black text-xl flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Home className="w-6 h-6" />
              <span>Pilih Modul Lain</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
