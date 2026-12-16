import React, { useEffect, useState } from 'react';
import { IDENTIFY_LEVELS } from '../data/levels';
import { GAME_OBJECTS } from '../data/objects';
import { ObjectCard } from '../components/common/ObjectCard';
import { FeedbackOverlay } from '../components/common/FeedbackOverlay';
import { useGame } from '../context/GameContext';
import { audioEngine } from '../utils/audio';

interface ModuleProps {
  level: number;
  onSelectLevel: (lvl: number) => void;
  onBackHome: () => void;
}

export const IdentifyModule: React.FC<ModuleProps> = ({
  level,
  onSelectLevel,
  onBackHome,
}) => {
  const { addStarToActiveTeam, markLevelComplete } = useGame();
  const data = IDENTIFY_LEVELS[level - 1] ?? IDENTIFY_LEVELS[0];

  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setFoundIds([]);
    setShakeId(null);
    setCompleted(false);
  }, [level]);

  const handleTapItem = (id: string) => {
    if (completed || foundIds.includes(id)) return;

    if (data.targetIds.includes(id)) {
      audioEngine.playCorrect();
      const nextFound = [...foundIds, id];
      setFoundIds(nextFound);

      if (nextFound.length === data.targetIds.length) {
        setTimeout(() => {
          audioEngine.playLevelComplete();
          addStarToActiveTeam(1);
          markLevelComplete('identify', level);
          setCompleted(true);
        }, 350);
      }
    } else {
      audioEngine.playTryAgain();
      setShakeId(id);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  return (
    <div className="w-full max-w-5xl flex flex-col items-center gap-6">
      <div className="bg-white/95 border-4 border-sky-300 rounded-3xl px-6 py-4 shadow-md text-center max-w-3xl">
        <p className="text-xl sm:text-3xl font-black text-slate-800">
          {data.instruction}
        </p>
        <p className="text-sm sm:text-base font-bold text-sky-600 mt-1">
          Ditemukan: {foundIds.length} / {data.targetIds.length} benda
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 py-2">
        {data.items.map((id) => {
          const obj = GAME_OBJECTS[id];
          if (!obj) return null;
          return (
            <ObjectCard
              key={id}
              item={obj}
              sizeClass="w-32 h-36 sm:w-40 sm:h-44"
              matched={foundIds.includes(id)}
              shake={shakeId === id}
              onClick={() => handleTapItem(id)}
            />
          );
        })}
      </div>

      <p className="text-sm font-bold text-slate-500 bg-white/80 px-4 py-1.5 rounded-full border border-slate-200">
        💡 Petunjuk: {data.hint}
      </p>

      <FeedbackOverlay
        visible={completed}
        level={level}
        totalLevels={IDENTIFY_LEVELS.length}
        message="Kamu berhasil mengidentifikasi semua benda dengan tepat!"
        onNextLevel={() => onSelectLevel(level + 1)}
        onReplay={() => {
          setFoundIds([]);
          setCompleted(false);
        }}
        onHome={onBackHome}
      />
    </div>
  );
};
