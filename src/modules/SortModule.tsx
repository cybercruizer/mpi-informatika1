import React, { useEffect, useState } from 'react';
import { SORT_LEVELS } from '../data/levels';
import { GAME_OBJECTS } from '../data/objects';
import { ObjectCard } from '../components/common/ObjectCard';
import { FeedbackOverlay } from '../components/common/FeedbackOverlay';
import { useGame } from '../context/GameContext';
import { useDualDragTap } from '../hooks/useDualDragTap';
import { audioEngine } from '../utils/audio';

interface ModuleProps {
  level: number;
  onSelectLevel: (lvl: number) => void;
  onBackHome: () => void;
}

export const SortModule: React.FC<ModuleProps> = ({
  level,
  onSelectLevel,
  onBackHome,
}) => {
  const { addStarToActiveTeam, markLevelComplete } = useGame();
  const data = SORT_LEVELS[level - 1] ?? SORT_LEVELS[0];

  const [placed, setPlaced] = useState<Record<string, string>>({}); // objectId -> bucketId
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const handlePlace = (objectId: string, bucketId: string) => {
    if (completed || placed[objectId]) return;
    const itemRule = data.items.find((it) => it.objectId === objectId);
    if (!itemRule) return;

    if (itemRule.bucketId === bucketId) {
      audioEngine.playCorrect();
      const nextPlaced = { ...placed, [objectId]: bucketId };
      setPlaced(nextPlaced);
      if (Object.keys(nextPlaced).length === data.items.length) {
        setTimeout(() => {
          audioEngine.playLevelComplete();
          addStarToActiveTeam(1);
          markLevelComplete('sort', level);
          setCompleted(true);
        }, 350);
      }
    } else {
      audioEngine.playTryAgain();
      setShakeId(objectId);
      setTimeout(() => setShakeId(null), 450);
    }
  };

  const { selectedId, ghost, handleItemPointerDown, handleDropZoneClick, clearSelection } =
    useDualDragTap(handlePlace);

  useEffect(() => {
    setPlaced({});
    setShakeId(null);
    setCompleted(false);
    clearSelection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const unplacedItems = data.items.filter((it) => !placed[it.objectId]);

  return (
    <div className="w-full max-w-5xl flex flex-col items-center gap-5">
      <div className="bg-white/95 border-4 border-rose-300 rounded-3xl px-6 py-3.5 shadow-md text-center max-w-3xl">
        <p className="text-xl sm:text-2xl font-black text-slate-800">
          {data.instruction}
        </p>
        <p className="text-xs sm:text-sm font-bold text-rose-600 mt-1">
          Seret benda ke wadah, atau ketuk benda lalu ketuk wadahnya!
        </p>
      </div>

      {/* 2 Buckets */}
      <div className="w-full grid grid-cols-2 gap-5">
        {data.buckets.map((bucket) => {
          const itemsInBucket = data.items.filter((it) => placed[it.objectId] === bucket.id);
          return (
            <div
              key={bucket.id}
              data-drop-id={bucket.id}
              onClick={() => handleDropZoneClick(bucket.id)}
              className={`min-h-[200px] sm:min-h-[230px] rounded-[2rem] border-4 border-dashed p-4 flex flex-col items-center gap-3 transition-all cursor-pointer ${bucket.colorClass} ${
                selectedId ? 'ring-4 ring-amber-300 scale-[1.01]' : ''
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-3xl">{bucket.emoji}</span>
                <span className="text-lg sm:text-xl font-black">{bucket.label}</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 flex-1">
                {itemsInBucket.map((it) => {
                  const obj = GAME_OBJECTS[it.objectId];
                  if (!obj) return null;
                  return (
                    <ObjectCard
                      key={it.objectId}
                      item={obj}
                      sizeClass="w-20 h-22 sm:w-24 sm:h-26"
                      showLabel={false}
                      matched
                    />
                  );
                })}
                {itemsInBucket.length === 0 && (
                  <span className="text-sm font-bold opacity-50">Letakkan di sini</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pool of unplaced items */}
      <div className="flex flex-wrap items-center justify-center gap-4 min-h-[136px] bg-white/80 border-2 border-slate-200 rounded-3xl px-6 py-4 w-full">
        {unplacedItems.map((it) => {
          const obj = GAME_OBJECTS[it.objectId];
          if (!obj) return null;
          return (
            <ObjectCard
              key={it.objectId}
              item={obj}
              sizeClass="w-26 h-28 sm:w-30 sm:h-32"
              selected={selectedId === it.objectId}
              shake={shakeId === it.objectId}
              onPointerDown={(e) => handleItemPointerDown(it.objectId, e)}
            />
          );
        })}
      </div>

      {ghost && GAME_OBJECTS[ghost.id] && (
        <div
          className="fixed pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 opacity-90 scale-110"
          style={{ left: ghost.x, top: ghost.y }}
        >
          <ObjectCard item={GAME_OBJECTS[ghost.id]} sizeClass="w-28 h-28" showLabel={false} selected />
        </div>
      )}

      <FeedbackOverlay
        visible={completed}
        level={level}
        totalLevels={SORT_LEVELS.length}
        message="Hebat! Semua benda sudah dipilah ke wadah yang benar!"
        onNextLevel={() => onSelectLevel(level + 1)}
        onReplay={() => {
          setPlaced({});
          setCompleted(false);
        }}
        onHome={onBackHome}
      />
    </div>
  );
};
