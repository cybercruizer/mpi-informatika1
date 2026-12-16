import React, { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../utils/audio';

export interface DragGhost {
  id: string;
  x: number;
  y: number;
}

/**
 * Dual interaction hook for Interactive Flat Panel:
 * Supports both Pointer Drag-and-Drop and Tap-to-Select -> Tap-to-Place.
 */
export function useDualDragTap(onPlace: (itemId: string, dropId: string) => void) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [ghost, setGhost] = useState<DragGhost | null>(null);

  const dragRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    isDragging: boolean;
  } | null>(null);

  const onPlaceRef = useRef(onPlace);
  onPlaceRef.current = onPlace;

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const current = dragRef.current;
      if (!current) return;
      const dx = e.clientX - current.startX;
      const dy = e.clientY - current.startY;
      if (!current.isDragging && Math.hypot(dx, dy) > 10) {
        current.isDragging = true;
      }
      if (current.isDragging) {
        setGhost({ id: current.id, x: e.clientX, y: e.clientY });
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      const current = dragRef.current;
      if (!current) return;

      if (current.isDragging) {
        setGhost(null);
        const el = document.elementFromPoint(e.clientX, e.clientY);
        const dropZone = el?.closest('[data-drop-id]') as HTMLElement | null;
        if (dropZone && dropZone.dataset.dropId) {
          onPlaceRef.current(current.id, dropZone.dataset.dropId);
          setSelectedId(null);
        }
      } else {
        // Treat as Tap-to-Select
        audioEngine.playTap();
        setSelectedId((prev) => (prev === current.id ? null : current.id));
      }

      dragRef.current = null;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, []);

  const handleItemPointerDown = (id: string, e: React.PointerEvent) => {
    e.preventDefault();
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      isDragging: false,
    };
  };

  const handleDropZoneClick = (dropId: string) => {
    if (selectedId) {
      onPlaceRef.current(selectedId, dropId);
      setSelectedId(null);
    }
  };

  const clearSelection = () => {
    setSelectedId(null);
    setGhost(null);
  };

  return {
    selectedId,
    ghost,
    handleItemPointerDown,
    handleDropZoneClick,
    clearSelection,
  };
}
