import React, { useEffect, useState } from 'react';
import { COMPARE_LEVELS } from '../data/levels';
import { GAME_OBJECTS } from '../data/objects';
import { FeedbackOverlay } from '../components/common/FeedbackOverlay';
import { useGame } from '../context/GameContext';
import { audioEngine } from '../utils/audio';

interface ModuleProps {
  level: number;
  onSelectLevel: (lvl: number) => void;
  onBackHome: () => void;
}

export const CompareModule: React.FC<ModuleProps> = ({
  level,
  onSelectLevel,
  onBackHome,
}) => {
  const { addStarToActiveTeam, markLevelComplete } = useGame();
  const data = COMPARE_LEVELS[level - 1] ?? COMPARE_LEVELS[0];

  const [shakeSide, setShakeSide] = useState<'left' | 'right' | null>(null);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setShakeSide(null);
    setCompleted(false);
  }, [level]);

  const handleChooseSide = (side: 'left' | 'right') => {
    if (completed) return;

    if (side === data.correctSide) {
      audioEngine.playLevelComplete();
      addStarToActiveTeam(1);
      markLevelComplete('compare', level);
      setCompleted(true);
    } else {
      audioEngine.playTryAgain();
      setShakeSide(side);
      setTimeout(() => setShakeSide(null), 450);
    }
  };

  const renderSide = (side: 'left' | 'right') => {
    const info = side === 'left' ? data.left : data.right;
    const obj = GAME_OBJECTS[info.objectId];
    if (!obj) return null;

    const isShaking = shakeSide === side;
    const isCorrect = completed && data.correctSide === side;

    return (
      <button
        type="button"
        onClick={() => handleChooseSide(side)}
        className={`flex-1 min-h-[260px] sm:min-h-[320px] rounded-[2rem] border-4 p-6 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer shadow-lg ${
          isCorrect
            ? 'bg-emerald-50 border-emerald-400 ring-4 ring-emerald-200 scale-[1.02]'
            : 'bg-white border-amber-300 hover:border-amber-500 hover:shadow-xl active:scale-95'
        } ${isShaking ? 'animate-gentle-shake border-rose-400 bg-rose-50' : ''}`}
      >
        <div className="flex flex-wrap items-center justify-center gap-3 min-h-[160px]">
          {Array.from({ length: info.count }, (_, idx) => (
            <div
              key={idx}
              style={{
                width: `${Math.round(104 * info.scale)}px`,
                height: `${Math.round(104 * info.scale)}px`,
              }}
              className="pointer-events-none"
              dangerouslySetInnerHTML={{ __html: obj.svg }}
            />
          ))}
        </div>
        <span className="px-5 py-2 rounded-2xl bg-amber-100 text-amber-900 font-black text-lg sm:text-xl">
          {info.label}
        </span>
      </button>
    );
  };

  return (
    <div className="w-full max-w-5xl flex flex-col items-center gap-6">
      <div className="bg-white/95 border-4 border-amber-300 rounded-3xl px-6 py-4 shadow-md text-center max-w-3xl">
        <p className="text-xl sm:text-3xl font-black text-slate-800">
          {data.instruction}
        </p>
        <p className="text-sm sm:text-base font-bold text-amber-600 mt-1">
          Sentuh kotak sebelah kiri atau kanan!
        </p>
      </div>

      <div className="w-full flex flex-col sm:flex-row items-stretch justify-center gap-6">
        {renderSide('left')}
        <div className="flex items-center justify-center">
          <span className="w-14 h-14 rounded-full bg-amber-400 text-amber-950 font-black text-xl flex items-center justify-center shadow">
            VS
          </span>
        </div>
        {renderSide('right')}
      </div>

      <FeedbackOverlay
        visible={completed}
        level={level}
        totalLevels={COMPARE_LEVELS.length}
        message="Pengamatanmu sangat teliti dalam membandingkan!"
        onNextLevel={() => onSelectLevel(level + 1)}
        onReplay={() => setCompleted(false)}
        onHome={onBackHome}
      />
    </div>
  );
};
