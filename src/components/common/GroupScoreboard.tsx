import React from 'react';
import { Star, Users, RotateCcw, Plus, Minus } from 'lucide-react';
import { useGame } from '../../context/GameContext';
import { audioEngine } from '../../utils/audio';

interface GroupScoreboardProps {
  compact?: boolean;
}

export const GroupScoreboard: React.FC<GroupScoreboardProps> = ({ compact = false }) => {
  const {
    groupCount,
    setGroupCount,
    activeTeams,
    activeTeamId,
    setActiveTeamId,
    adjustTeamStar,
    resetGroupStars,
  } = useGame();

  if (compact) {
    return (
      <div className="flex items-center gap-2 bg-white/90 border-2 border-slate-200 rounded-2xl px-3 py-1.5 shadow-sm">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider hidden sm:inline">
          Giliran:
        </span>
        {activeTeams.map((team) => {
          const isActive = team.id === activeTeamId;
          return (
            <button
              key={team.id}
              type="button"
              onClick={() => {
                audioEngine.playTap();
                setActiveTeamId(team.id);
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 transition-all cursor-pointer ${
                isActive
                  ? `${team.bgClass} ${team.borderClass} ${team.colorClass} scale-105 shadow-sm font-extrabold`
                  : 'bg-slate-50 border-transparent text-slate-500 hover:bg-slate-100 font-semibold'
              }`}
              title={`Pilih ${team.name} sebagai giliran aktif`}
            >
              <span className="text-xl leading-none">{team.emoji}</span>
              <span className="text-sm font-bold flex items-center gap-0.5">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                {team.stars}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl border-4 border-sky-200 shadow-lg p-4 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-800 leading-tight">
              Papan Kelompok Kelas
            </h2>
            <p className="text-xs text-slate-500 font-semibold">
              Ketuk kelompok untuk memilih giliran bermain di IFP
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-1">
            {[2, 3, 4].map((count) => (
              <button
                key={count}
                type="button"
                onClick={() => {
                  audioEngine.playTap();
                  setGroupCount(count);
                }}
                className={`px-3 py-1.5 rounded-lg text-sm font-extrabold transition-all cursor-pointer ${
                  groupCount === count
                    ? 'bg-sky-500 text-white shadow'
                    : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                {count} Tim
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              audioEngine.playTap();
              resetGroupStars();
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs border border-rose-200 cursor-pointer"
            title="Reset bintang semua kelompok"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className={`grid gap-3 ${groupCount === 2 ? 'grid-cols-2' : groupCount === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'}`}>
        {activeTeams.map((team) => {
          const isActive = team.id === activeTeamId;
          return (
            <div
              key={team.id}
              onClick={() => {
                audioEngine.playTap();
                setActiveTeamId(team.id);
              }}
              className={`relative rounded-2xl border-3 p-3 transition-all cursor-pointer flex flex-col items-center gap-2 ${
                isActive
                  ? `${team.bgClass} ${team.borderClass} shadow-md scale-[1.02]`
                  : 'bg-slate-50 border-slate-200 hover:border-slate-300'
              }`}
            >
              {isActive && (
                <span className="absolute -top-2.5 px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 text-[11px] font-black uppercase tracking-wide shadow">
                  Sedang Main
                </span>
              )}

              <div className="flex items-center gap-2 mt-1">
                <span className="text-3xl">{team.emoji}</span>
                <span className={`font-extrabold text-sm sm:text-base ${team.colorClass}`}>
                  {team.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioEngine.playTap();
                    adjustTeamStar(team.id, -1);
                  }}
                  className="w-8 h-8 rounded-full bg-white/80 hover:bg-white border border-slate-300 flex items-center justify-center text-slate-600 cursor-pointer"
                  aria-label="Kurangi bintang"
                >
                  <Minus className="w-4 h-4" />
                </button>

                <div className="flex items-center gap-1 bg-white px-3 py-1 rounded-xl border border-amber-200 shadow-inner min-w-[68px] justify-center">
                  <Star className="w-5 h-5 fill-amber-400 text-amber-500" />
                  <span className="text-xl font-black text-slate-800">{team.stars}</span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    audioEngine.playCorrect();
                    adjustTeamStar(team.id, 1);
                  }}
                  className="w-8 h-8 rounded-full bg-white/80 hover:bg-white border border-slate-300 flex items-center justify-center text-slate-600 cursor-pointer"
                  aria-label="Tambah bintang"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
