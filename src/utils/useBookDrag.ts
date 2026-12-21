import { useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent, MouseEvent as ReactMouseEvent } from 'react';

type Direction = 'forward' | 'backward';
type Drag = {
  id: number;
  x: number;
  y: number;
  width: number;
  origin: number;
  direction?: Direction;
  progress: number;
  vertical: boolean;
  corner: Direction | null;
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

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Clip one leaf along a bowed crease. The bright reverse side and cast shadow
// move together, with the bend strongest near the corner the reader grabbed.
function paper(leaf: HTMLElement, direction: Direction, origin: number) {
  const forward = direction === 'forward';
  const shade = document.createElement('div');
  shade.ariaHidden = 'true';
  shade.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden';
  const roll = document.createElement('div');
  roll.style.cssText = 'position:absolute;inset:0;pointer-events:none';
  shade.append(roll);
  leaf.append(shade);
  const previous = leaf.style.clipPath;
  const point = (x: number, y: number) => (forward ? x : 100 - x) + '% ' + y + '%';

  const draw = (p: number) => {
    const bend = Math.sin(Math.PI * p);
    const depth = Math.min(26 * bend, 70 * p);
    const edge: string[] = [];
    const back: string[] = [];
    for (let i = 0; i <= 12; i++) {
      const y = i / 12;
      const offset = (origin - y) * (origin - 0.5) * 2;
      const x = 100 * (1 - p) + bend * (41 * offset + 6 * y * (1 - y));
      edge.push(point(x, 100 * y));
      back.unshift(point(x - depth * Math.max(0, 1 - 1.3 * offset), 100 * y));
    }
    leaf.style.clipPath = 'polygon(' + [point(0, 0), ...edge, point(0, 100)].join(',') + ')';
    roll.style.clipPath = 'polygon(' + [...edge, ...back].join(',') + ')';
    // Project the shading onto the crease normal using the A4 height/width.
    const slope = 82 * (origin - .5) * bend;
    const angle = (forward ? 90 : 270) + (forward ? 1 : -1) * Math.atan(slope / 141.42) * 180 / Math.PI;
    const span = 100 + Math.abs(slope);
    const center = 100 * (1 - p) + slope * (origin - .5) + 1.5 * bend;
    const stop = 50 + (center - 50) * 100 / span;
    const width = depth * 100 / span;
    roll.style.background = `linear-gradient(${angle}deg,#c2c6c8 ${stop-width}%,#f5f5f2 ${stop-width*.73}%,#fff ${stop-width*.42}%,#d7d9d7 ${stop-width*.11}%,#949da5 ${stop+2}%)`;
    shade.style.background = `linear-gradient(${angle}deg,transparent ${stop-width-10}%,rgba(12,25,40,${bend*.25}) ${stop-width}%,transparent ${stop}%)`;
  };
  return { draw, remove() { shade.remove(); leaf.style.clipPath = previous; } };
}

// Use elapsed time so the turn duration stays consistent across refresh rates.
function animate(from: number, to: number, draw: (p: number) => void, done: () => void) {
  const start = performance.now();
  const duration = 460 * Math.sqrt(Math.abs(to - from));
  let frame = 0;
  const tick = (now: number) => {
    const t = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
    const ease = from === 0 ? t*t*(3-2*t) : 1 - (1-t)**3;
    draw(from + (to - from) * ease);
    if (t < 1) frame = requestAnimationFrame(tick);
    else done();
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

export function useBookDrag({ canGoNext, canGoPrev, onNext, onPrevious }: BookDragOptions) {
  const stage = useRef<HTMLDivElement>(null);
  const gesture = useRef<Drag | null>(null);
  const previous = useRef<HTMLElement[]>([]);
  const cleanup = useRef<(() => void) | null>(null);
  const fold = useRef<ReturnType<typeof paper> | null>(null);
  const skipTurn = useRef(false);
  const suppressClickUntil = useRef(0);
  const [dragDirection, setDragDirection] = useState<Direction | null>(null);

  // Cancel old frames before a rapid second turn, resize or switch to Read.
  function clear() {
    cleanup.current?.();
    cleanup.current = null;
    fold.current?.remove();
    fold.current = null;
    const active = gesture.current;
    gesture.current = null;
    const book = stage.current;
    if (book) {
      delete book.dataset.dragging;
      if (active && book.hasPointerCapture(active.id)) book.releasePointerCapture(active.id);
    }
  }
  function reset() {
    clear();
    setDragDirection(null);
  }
  useLayoutEffect(() => {
    window.addEventListener('resize', reset);
    return () => {
      window.removeEventListener('resize', reset);
      clear();
      previous.current = [];
    };
  }, []);

  // Set touch-action before contact. A fitted phone page has nothing to scroll,
  // so the browser can leave diagonal pulls to us while retaining pinch zoom.
  useLayoutEffect(() => {
    const book = stage.current;
    if (!book) return;
    const update = () => {
      let panel = book.parentElement;
      while (panel && !/auto|scroll|hidden/.test(getComputedStyle(panel).overflowY)) {
        panel = panel.parentElement;
      }
      const bounds = book.getBoundingClientRect();
      const fits = bounds.height <= (panel?.clientHeight ?? window.innerHeight) + 1 &&
        bounds.width <= (panel?.clientWidth ?? window.innerWidth) + 1;
      book.style.touchAction = fits && window.matchMedia('(max-width: 1023px)').matches
        ? 'pinch-zoom' : 'pan-y pinch-zoom';
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(book);
    if (book.parentElement) observer.observe(book.parentElement);
    return () => observer.disconnect();
  });

  // Buttons and keyboard use the outgoing page React has just detached.
  // It stays inert during the turn and is discarded immediately afterwards.
  useLayoutEffect(() => {
    const book = stage.current;
    if (!book) return;
    const pages = Array.from(book.querySelectorAll<HTMLElement>(':scope > [data-page-number]'));
    const old = previous.current;
    previous.current = pages;
    for (const page of pages) page.style.animation = 'none';
    if (!old.length || !pages.length || old[0] === pages[0]) return;
    reset();
    if (skipTurn.current || reduced()) {
      skipTurn.current = false;
      return;
    }
    const forward = Number(pages[0].dataset.pageNumber) > Number(old[0].dataset.pageNumber);
    const leaf = old[forward ? old.length - 1 : 0];
    if (leaf.isConnected) return;
    leaf.inert = true;
    leaf.removeAttribute('data-page-number');
    Object.assign(leaf.style, { position: 'absolute', top: '0', zIndex: '3',
      left: forward ? 'auto' : '0', right: forward ? '0' : 'auto', pointerEvents: 'none' });
    book.append(leaf);
    const turn = paper(leaf, forward ? 'forward' : 'backward', .94);
    const stop = animate(0, 1, turn.draw, () => { leaf.remove(); cleanup.current = null; });
    cleanup.current = () => { stop(); leaf.remove(); };
  });

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) { reset(); return; }
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey ||
      (event.target instanceof Element && event.target.closest(
        'a,button,input,select,textarea,label,[role="button"],[contenteditable="true"],[data-horizontal-scroll]'))) return;
    reset();
    const book = event.currentTarget;
    const rect = book.getBoundingClientRect();
    if (!rect.width || !rect.height || !previous.current.length) return;
    // Reserve diagonal gestures for the outer corners of the physical page.
    const inset = Math.min(82, rect.width * .22, rect.height * .2);
    const nearEnd = Math.min(event.clientY - rect.top, rect.bottom - event.clientY) <= inset;
    const corner = !nearEnd ? null : rect.right - event.clientX <= inset ? 'forward'
      : event.clientX - rect.left <= inset ? 'backward' : null;
    gesture.current = { corner, id: event.pointerId, x: event.clientX, y: event.clientY,
      width: rect.width / previous.current.length, origin: (event.clientY - rect.top) / rect.height,
      progress: 0, vertical: false };
    book.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId || active.vertical) return;
    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    if (!active.direction) {
      if (active.corner) {
        const inward = active.corner === 'forward' ? -dx : dx;
        if (inward < 4 || inward < Math.abs(dy) * .32) return;
      } else {
        if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) active.vertical = true;
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)*1.15) return;
      }
      const forward = dx < 0;
      if (forward ? !canGoNext : !canGoPrev) return;
      active.direction = forward ? 'forward' : 'backward';
      // Manual feedback follows the finger even with reduced motion.
      // Automatic release and button animations still respect that preference.
      const pages = previous.current;
      fold.current = paper(pages[forward ? pages.length - 1 : 0], active.direction, active.origin);
      event.currentTarget.dataset.dragging = 'true';
      setDragDirection(active.direction);
    }
    const distance = Math.max(0, active.direction === 'forward' ? -dx : dx);
    // Give the first few pixels of a corner pull a visible lip beyond the fingertip.
    const lift = active.corner ? Math.min(14, distance * .8) : 0;
    active.progress = Math.min(.99, (distance + lift) / active.width);
    if (!fold.current || cleanup.current) return;
    const frame = requestAnimationFrame(() => {
      cleanup.current = null;
      fold.current?.draw(active.progress);
    });
    cleanup.current = () => cancelAnimationFrame(frame);
  }

  // A short drag returns to its starting edge. Never commit a cancelled touch.
  function release(event: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) {
    const active = gesture.current;
    if (!active || active.id !== event.pointerId) return;
    gesture.current = null;
    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    const inward = active.corner === 'forward' ? -dx : dx;
    const cornerTurn = inward >= Math.min(72, Math.max(34, active.width * .15)) &&
      inward >= Math.abs(dy) * .4;
    const direction = cancelled || active.vertical ? null :
      active.corner ? (cornerTurn ? active.corner : null) : getDragDirection(dx, dy, active.width);
    const commit = direction && (!active.direction || active.direction === direction) &&
      (direction === 'forward' ? canGoNext : canGoPrev);
    if (active.direction || commit) suppressClickUntil.current = Date.now() + 220;
    const turn = fold.current;
    const finish = () => {
      reset();
      if (!commit) return;
      skipTurn.current = !!turn;
      if (direction === 'forward') onNext();
      else onPrevious();
    };
    cleanup.current?.();
    if (!turn || reduced()) { finish(); return; }
    cleanup.current = animate(active.progress, commit ? 1 : 0, turn.draw, finish);
  }

  function onClickCapture(event: ReactMouseEvent<HTMLDivElement>) {
    if (event.detail && Date.now() < suppressClickUntil.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressClickUntil.current = 0;
    }
  }

  const cancel = (event: ReactPointerEvent<HTMLDivElement>) => release(event, true);
  return { dragDirection, dragHandlers: {
    ref: stage, onPointerDown, onPointerMove, onClickCapture,
    onPointerUp: (event: ReactPointerEvent<HTMLDivElement>) => release(event, false),
    onPointerCancel: cancel, onLostPointerCapture: cancel,
    onDragStart: (event: React.DragEvent<HTMLDivElement>) => event.preventDefault(),
  }};
}
