import React, { useEffect, useState } from 'react';
import { CHOOSE_LEVELS } from '../data/levels';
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

export const ChooseModule: React.FC<ModuleProps> = ({
  level,
  onSelectLevel,
  onBackHome,
}) => {
  const { addStarToActiveTeam, markLevelComplete } = useGame();
  const data = CHOOSE_LEVELS[level - 1] ?? CHOOSE_LEVELS[0];

  const [selectedCorrect, setSelectedCorrect] = useState<string[]>([]);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    setSelectedCorrect([]);
    setShakeId(null);
    setCompleted(false);
  }, [level]);

  const handleChoose = (id: string) => {
    if (completed || selectedCorrect.includes(id)) return;

    if (data.correctIds.includes(id)) {
      audioEngine.playCorrect();
      const next = [...selectedCorrect, id];
      setSelectedCorrect(next);
      if (next.length === data.correctIds.length) {
        setTimeout(() => {
          audioEngine.playLevelComplete();
          addStarToActiveTeam(1);
          markLevelComplete('choose', level);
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
      <div className="bg-white/95 border-4 border-emerald-300 rounded-3xl px-6 py-4 shadow-md text-center max-w-3xl flex flex-col items-center gap-1">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{data.scenarioEmoji}</span>
          <h2 className="text-xl sm:text-2xl font-black text-emerald-700">
            {data.scenarioTitle}
          </h2>
        </div>
        <p className="text-lg sm:text-2xl font-black text-slate-800">
          {data.instruction}
        </p>
        <p className="text-sm font-bold text-emerald-600">
          Dipilih: {selectedCorrect.length} / {data.correctIds.length}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 py-2">
        {data.options.map((id) => {
          const obj = GAME_OBJECTS[id];
          if (!obj) return null;
          return (
            <ObjectCard
              key={id}
              item={obj}
              sizeClass="w-32 h-36 sm:w-40 sm:h-44"
              matched={selectedCorrect.includes(id)}
              shake={shakeId === id}
              onClick={() => handleChoose(id)}
            />
          );
        })}
      </div>

      <FeedbackOverlay
        visible={completed}
        level={level}
        totalLevels={CHOOSE_LEVELS.length}
        message="Pilihan yang sangat tepat untuk menyelesaikan masalah!"
        onNextLevel={() => onSelectLevel(level + 1)}
        onReplay={() => {
          setSelectedCorrect([]);
          setCompleted(false);
        }}
        onHome={onBackHome}
      />
    </div>
  );
};
