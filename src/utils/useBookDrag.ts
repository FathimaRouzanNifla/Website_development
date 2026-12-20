import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, MouseEvent as ReactMouseEvent } from 'react';

type Direction = 'forward' | 'backward';
type Gesture = {
  id: number;
  stage: HTMLDivElement;
  x: number;
  y: number;
  width: number;
  direction: Direction | null;
  leaf: HTMLElement | null;
};

// A short vertical movement is not a page turn. Require a deliberate horizontal drag.
export function getDragDirection(dx: number, dy: number, pageWidth: number): Direction | null {
  const threshold = Math.min(90, Math.max(48, pageWidth * 0.22));
  if (Math.abs(dx) < threshold || Math.abs(dx) < Math.abs(dy) * 1.35) return null;
  return dx < 0 ? 'forward' : 'backward';
}

interface BookDragOptions {
  canGoNext: boolean;
  canGoPrev: boolean;
  onNext: () => void;
  onPrevious: () => void;
}

// Pointer capture keeps the leaf attached to the cursor even beyond the page edge.
// Only the active leaf is transformed; parent state updates once per drag, not per frame.
export function useBookDrag({ canGoNext, canGoPrev, onNext, onPrevious }: BookDragOptions) {
  const gesture = useRef<Gesture | null>(null);
  const suppressClickUntil = useRef(0);
  const [dragDirection, setDragDirection] = useState<Direction | null>(null);

  const clearLeaf = (active: Gesture) => {
    active.leaf?.removeAttribute('data-drag-leaf');
    active.leaf?.style.removeProperty('--gv-drag-angle');
    active.leaf?.style.removeProperty('--gv-drag-origin');
    active.leaf = null;
    active.direction = null;
    active.stage.removeAttribute('data-dragging');
  };

  const reset = () => {
    const active = gesture.current;
    gesture.current = null;
    if (active) {
      clearLeaf(active);
      if (active.stage.hasPointerCapture(active.id)) active.stage.releasePointerCapture(active.id);
    }
    setDragDirection(null);
  };

  useEffect(() => () => {
    const active = gesture.current;
    if (active) clearLeaf(active);
    gesture.current = null;
  }, []);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    // Don't intercept links, controls, table scroll or multi-touch zoom.
    if (!event.isPrimary) {
      if (gesture.current) reset();
      return;
    }
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey ||
      (event.target instanceof Element &&
        event.target.closest('a,button,input,select,textarea,label,[role="button"],[contenteditable="true"],[data-horizontal-scroll]'))) return;
    const stage = event.currentTarget;
    const pages = stage.querySelectorAll<HTMLElement>(':scope > [data-page-number]');
    if (!pages.length) return;
    reset();
    gesture.current = {
      id: event.pointerId,
      stage,
      x: event.clientX,
      y: event.clientY,
      width: stage.getBoundingClientRect().width / pages.length,
      direction: null,
      leaf: null,
    };
    stage.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = gesture.current;
    if (!active || event.pointerId !== active.id) return;
    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 1.15) {
      if (active.direction) { clearLeaf(active); setDragDirection(null); }
      return;
    }
    const direction: Direction = dx < 0 ? 'forward' : 'backward';
    if ((direction === 'forward' && !canGoNext) || (direction === 'backward' && !canGoPrev)) {
      if (active.direction) { clearLeaf(active); setDragDirection(null); }
      return;
    }
    if (active.direction !== direction) {
      clearLeaf(active);
      const leaves = active.stage.querySelectorAll<HTMLElement>(':scope > [data-page-number]');
      active.leaf = direction === 'forward' ? leaves[leaves.length - 1] : leaves[0];
      active.direction = direction;
      active.stage.dataset.dragging = 'true';
      active.leaf?.setAttribute('data-drag-leaf', '');
      active.leaf?.style.setProperty('--gv-drag-origin', direction === 'forward' ? 'left center' : 'right center');
      setDragDirection(direction);
    }
    // Angle is based on screen pixels so mouse and phone dragging feel consistent at any scale.
    const progress = Math.min(1, Math.abs(dx) / Math.max(1, active.width * 0.72));
    const angle = progress * (direction === 'forward' ? -78 : 78);
    active.leaf?.style.setProperty('--gv-drag-angle', angle + 'deg');
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = gesture.current;
    if (!active || event.pointerId !== active.id) return;
    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    const direction = getDragDirection(dx, dy, active.width);
    if (active.direction || direction) suppressClickUntil.current = Date.now() + 220;
    reset();
    if (direction === 'forward' && canGoNext) onNext();
    if (direction === 'backward' && canGoPrev) onPrevious();
  };

  const onPointerCancel = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (gesture.current?.id === event.pointerId) reset();
  };

  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (Date.now() < suppressClickUntil.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickUntil.current = 0;
    }
  };

  return {
    dragDirection,
    dragHandlers: {
      onPointerDown, onPointerMove, onPointerUp, onPointerCancel,
      onLostPointerCapture: onPointerCancel, onClickCapture,
      onDragStart: (event: React.DragEvent<HTMLDivElement>) => event.preventDefault(),
    },
  };
}
