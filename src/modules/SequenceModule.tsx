import React, { useEffect, useState } from 'react';
import { SEQUENCE_LEVELS } from '../data/levels';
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

export const SequenceModule: React.FC<ModuleProps> = ({
  level,
  onSelectLevel,
  onBackHome,
}) => {
  const { addStarToActiveTeam, markLevelComplete } = useGame();
  const data = SEQUENCE_LEVELS[level - 1] ?? SEQUENCE_LEVELS[0];

  const [slotValues, setSlotValues] = useState<Record<number, string>>({}); // slotIndex -> poolUid
  const [shakeUid, setShakeUid] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const handlePlace = (poolUid: string, dropId: string) => {
    if (completed) return;
    const slotIndex = Number(dropId.replace('slot-', ''));
    const slot = data.slots.find((s) => s.index === slotIndex);
    const poolItem = data.pool.find((p) => p.uid === poolUid);
    if (!slot || !poolItem || slot.prefilled || slotValues[slotIndex]) return;

    const isMatch =
      poolItem.objectId === slot.expectedObjectId &&
      (slot.scale === undefined || poolItem.scale === slot.scale);

    if (isMatch) {
      audioEngine.playCorrect();
      const next = { ...slotValues, [slotIndex]: poolUid };
      setSlotValues(next);

      const requiredSlots = data.slots.filter((s) => !s.prefilled);
      if (Object.keys(next).length === requiredSlots.length) {
        setTimeout(() => {
          audioEngine.playLevelComplete();
          addStarToActiveTeam(1);
          markLevelComplete('sequence', level);
          setCompleted(true);
        }, 350);
      }
    } else {
      audioEngine.playTryAgain();
      setShakeUid(poolUid);
      setTimeout(() => setShakeUid(null), 450);
    }
  };

  const { selectedId, ghost, handleItemPointerDown, handleDropZoneClick, clearSelection } =
    useDualDragTap(handlePlace);

  useEffect(() => {
    setSlotValues({});
    setShakeUid(null);
    setCompleted(false);
    clearSelection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const usedUids = Object.values(slotValues);
  const remainingPool = data.pool.filter((p) => !usedUids.includes(p.uid));
  const ghostPoolItem = ghost ? data.pool.find((p) => p.uid === ghost.id) : null;

  return (
    <div className="w-full max-w-6xl flex flex-col items-center gap-6">
      <div className="bg-white/95 border-4 border-teal-300 rounded-3xl px-6 py-3.5 shadow-md text-center max-w-3xl">
        <p className="text-xl sm:text-2xl font-black text-slate-800">
          {data.instruction}
        </p>
        <p className="text-xs sm:text-sm font-bold text-teal-600 mt-1">
          Seret atau ketuk gambar, lalu ketuk kotak urutan yang sesuai!
        </p>
      </div>

      {/* Ordered Slots */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 w-full">
        {data.slots.map((slot) => {
          const placedUid = slotValues[slot.index];
          const placedPool = placedUid ? data.pool.find((p) => p.uid === placedUid) : null;
          const displayObjectId = slot.prefilled
            ? slot.expectedObjectId
            : placedPool?.objectId;
          const obj = displayObjectId ? GAME_OBJECTS[displayObjectId] : null;
          const scale = slot.scale ?? placedPool?.scale ?? 1;

          return (
            <div
              key={slot.index}
              data-drop-id={`slot-${slot.index}`}
              onClick={() => handleDropZoneClick(`slot-${slot.index}`)}
              className={`w-28 h-34 sm:w-34 sm:h-40 rounded-3xl border-4 flex flex-col items-center justify-between p-2.5 transition-all cursor-pointer ${
                slot.prefilled || placedPool
                  ? 'bg-teal-50 border-teal-400 shadow-md'
                  : selectedId
                  ? 'bg-amber-50 border-dashed border-amber-400 ring-4 ring-amber-200'
                  : 'bg-white border-dashed border-slate-300 hover:border-teal-400'
              }`}
            >
              <span className="px-2.5 py-0.5 rounded-full bg-teal-600 text-white text-xs font-black">
                {slot.label}
              </span>

              <div className="flex-1 flex items-center justify-center w-full">
                {obj ? (
                  <div
                    style={{
                      width: `${Math.round(74 * scale)}px`,
                      height: `${Math.round(74 * scale)}px`,
                    }}
                    className="pointer-events-none"
                    dangerouslySetInnerHTML={{ __html: obj.svg }}
                  />
                ) : (
                  <span className="text-3xl font-black text-slate-300">?</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pool */}
      <div className="flex flex-wrap items-center justify-center gap-4 min-h-[140px] bg-white/80 border-2 border-slate-200 rounded-3xl px-6 py-4 w-full">
        {remainingPool.map((item) => {
          const obj = GAME_OBJECTS[item.objectId];
          if (!obj) return null;
          const customObj = item.label ? { ...obj, name: item.label } : obj;
          return (
            <div
              key={item.uid}
              style={{ transform: item.scale ? `scale(${0.75 + item.scale * 0.2})` : undefined }}
            >
              <ObjectCard
                item={customObj}
                sizeClass="w-26 h-28 sm:w-30 sm:h-32"
                selected={selectedId === item.uid}
                shake={shakeUid === item.uid}
                onPointerDown={(e) => handleItemPointerDown(item.uid, e)}
              />
            </div>
          );
        })}
      </div>

      {ghostPoolItem && GAME_OBJECTS[ghostPoolItem.objectId] && ghost && (
        <div
          className="fixed pointer-events-none z-50 -translate-x-1/2 -translate-y-1/2 opacity-90 scale-110"
          style={{ left: ghost.x, top: ghost.y }}
        >
          <ObjectCard
            item={GAME_OBJECTS[ghostPoolItem.objectId]}
            sizeClass="w-28 h-28"
            showLabel={false}
            selected
          />
        </div>
      )}

      <FeedbackOverlay
        visible={completed}
        level={level}
        totalLevels={SEQUENCE_LEVELS.length}
        message="Keren! Urutan dan polanya tersusun dengan sempurna!"
        onNextLevel={() => onSelectLevel(level + 1)}
        onReplay={() => {
          setSlotValues({});
          setCompleted(false);
        }}
        onHome={onBackHome}
      />
    </div>
  );
};
