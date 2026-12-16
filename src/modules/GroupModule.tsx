import React, { useEffect, useState } from 'react';
import { GROUP_LEVELS } from '../data/levels';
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

export const GroupModule: React.FC<ModuleProps> = ({
  level,
  onSelectLevel,
  onBackHome,
}) => {
  const { addStarToActiveTeam, markLevelComplete } = useGame();
  const data = GROUP_LEVELS[level - 1] ?? GROUP_LEVELS[0];

  const [placed, setPlaced] = useState<Record<string, string>>({});
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const handlePlace = (objectId: string, groupId: string) => {
    if (completed || placed[objectId]) return;
    const rule = data.items.find((it) => it.objectId === objectId);
    if (!rule) return;

    if (rule.groupId === groupId) {
      audioEngine.playCorrect();
      const next = { ...placed, [objectId]: groupId };
      setPlaced(next);
      if (Object.keys(next).length === data.items.length) {
        setTimeout(() => {
          audioEngine.playLevelComplete();
          addStarToActiveTeam(1);
          markLevelComplete('group', level);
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

  const unplaced = data.items.filter((it) => !placed[it.objectId]);

  return (
    <div className="w-full max-w-6xl flex flex-col items-center gap-5">
      <div className="bg-white/95 border-4 border-violet-300 rounded-3xl px-6 py-3.5 shadow-md text-center max-w-3xl">
        <p className="text-xl sm:text-2xl font-black text-slate-800">
          {data.instruction}
        </p>
        <p className="text-xs sm:text-sm font-bold text-violet-600 mt-1">
          Seret atau ketuk benda, lalu masukkan ke kotak kelompoknya!
        </p>
      </div>

      {/* 3 Group Boxes */}
      <div className="w-full grid grid-cols-3 gap-4">
        {data.groups.map((grp) => {
          const itemsInGroup = data.items.filter((it) => placed[it.objectId] === grp.id);
          return (
            <div
              key={grp.id}
              data-drop-id={grp.id}
              onClick={() => handleDropZoneClick(grp.id)}
              className={`min-h-[190px] sm:min-h-[220px] rounded-[2rem] border-4 border-dashed p-3 sm:p-4 flex flex-col items-center gap-2.5 transition-all cursor-pointer ${grp.colorClass} ${
                selectedId ? 'ring-4 ring-amber-300 scale-[1.01]' : ''
              }`}
            >
              <div className="flex items-center gap-1.5 text-center">
                <span className="text-2xl sm:text-3xl">{grp.emoji}</span>
                <span className="text-sm sm:text-lg font-black leading-tight">{grp.label}</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 flex-1">
                {itemsInGroup.map((it) => {
                  const obj = GAME_OBJECTS[it.objectId];
                  if (!obj) return null;
                  return (
                    <ObjectCard
                      key={it.objectId}
                      item={obj}
                      sizeClass="w-18 h-20 sm:w-22 sm:h-24"
                      showLabel={false}
                      matched
                    />
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Unplaced pool */}
      <div className="flex flex-wrap items-center justify-center gap-3.5 min-h-[130px] bg-white/80 border-2 border-slate-200 rounded-3xl px-5 py-3.5 w-full">
        {unplaced.map((it) => {
          const obj = GAME_OBJECTS[it.objectId];
          if (!obj) return null;
          return (
            <ObjectCard
              key={it.objectId}
              item={obj}
              sizeClass="w-24 h-26 sm:w-28 sm:h-30"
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
          <ObjectCard item={GAME_OBJECTS[ghost.id]} sizeClass="w-26 h-26" showLabel={false} selected />
        </div>
      )}

      <FeedbackOverlay
        visible={completed}
        level={level}
        totalLevels={GROUP_LEVELS.length}
        message="Luar biasa! Kamu berhasil mengelompokkan semuanya!"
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
