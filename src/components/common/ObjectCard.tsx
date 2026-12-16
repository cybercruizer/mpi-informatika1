import React from 'react';
import { GameObject } from '../../types/game';

interface ObjectCardProps {
  item: GameObject;
  sizeClass?: string;
  showLabel?: boolean;
  selected?: boolean;
  matched?: boolean;
  shake?: boolean;
  onClick?: () => void;
  onPointerDown?: (e: React.PointerEvent<HTMLDivElement>) => void;
  className?: string;
}

export const ObjectCard: React.FC<ObjectCardProps> = ({
  item,
  sizeClass = 'w-28 h-28 sm:w-32 sm:h-32',
  showLabel = true,
  selected = false,
  matched = false,
  shake = false,
  onClick,
  onPointerDown,
  className = '',
}) => {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onPointerDown={onPointerDown}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' || e.key === ' ') && onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group flex flex-col items-center justify-center rounded-3xl border-4 p-2.5 transition-all select-none cursor-pointer ${sizeClass} ${
        matched
          ? 'bg-emerald-50 border-emerald-400 ring-4 ring-emerald-200 scale-95 opacity-80'
          : selected
          ? 'bg-amber-50 border-amber-500 ring-4 ring-amber-300 scale-105 shadow-xl'
          : 'bg-white border-slate-200 hover:border-sky-400 hover:shadow-lg active:scale-95 shadow-md'
      } ${shake ? 'animate-gentle-shake border-rose-400 bg-rose-50' : ''} ${className}`}
    >
      <div
        className="w-full flex-1 flex items-center justify-center pointer-events-none"
        dangerouslySetInnerHTML={{ __html: item.svg }}
      />
      {showLabel && (
        <span className="mt-1 text-xs sm:text-sm font-extrabold text-slate-700 text-center leading-tight line-clamp-1 pointer-events-none">
          {item.name}
        </span>
      )}
    </div>
  );
};
