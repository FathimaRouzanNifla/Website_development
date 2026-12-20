import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useMobileReader } from './utils/useMobileReader';
import { usePrintDeck } from './utils/usePrintDeck';
import { useReaderTables } from './utils/useReaderTables';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutGrid,
  List,
  Maximize2,
  Minimize2,
  Printer,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BRAND_INFO, CATALOGUE_PAGES, TOTAL_PAGES } from './data/catalogue';
import { CataloguePageRenderer } from './components/pages/CataloguePageRenderer';
import { PAGE_HEIGHT, PAGE_WIDTH } from './components/pages/PageShell';

import { FlipbookViewer } from './components/viewer/FlipbookViewer';
import { TableOfContentsDrawer } from './components/viewer/TableOfContentsDrawer';
import { ThumbnailsDrawer } from './components/viewer/ThumbnailsDrawer';
import {
  MAX_ZOOM,
  MIN_ZOOM,
  ZOOM_STEP,
  clampZoom,
  computeBookDimensions,
  computeSpreadLabel,
  stepPageIndex,
} from './utils/flipbook';
import type { BookDimensions } from './utils/flipbook';

export default function App() {
  const mobile = useMobileReader();
  const [readMode, setReadMode] = useState(false);
  const [turnDirection, setTurnDirection] = useState<'forward' | 'backward'>('forward');
  const mobileReader = mobile && readMode;
  const { printing, print } = usePrintDeck();
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const appShellRef = useRef<HTMLDivElement | null>(null);

  const [pageIndex, setPageIndex] = useState(0);
  const readerRef = useReaderTables(pageIndex, mobileReader);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [thumbsOpen, setThumbsOpen] = useState(false);
  const [dimensions, setDimensions] = useState<BookDimensions>(() =>
    typeof window !== 'undefined'
      ? computeBookDimensions(window.innerWidth, window.innerHeight - 130)
      : { width: 460, height: 650, isPortrait: false }
  );

  // Resize only the visible A4 spread, including when switching reading modes.
  useEffect(() => {
    const updateSize = () => {
      const container = stageContainerRef.current;
      const w = container ? container.clientWidth : window.innerWidth;
      const h = container ? container.clientHeight : window.innerHeight - 130;
      const next = computeBookDimensions(w, h);
      setDimensions((prev) =>
        prev.width === next.width &&
        prev.height === next.height &&
        prev.isPortrait === next.isPortrait
          ? prev
          : next
      );
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    if (stageContainerRef.current) ro.observe(stageContainerRef.current);
    window.addEventListener('resize', updateSize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, [mobile, readMode]);

  // Track native fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const singlePage = mobile || dimensions.isPortrait;

  // Update directly from the latest page index; rapid clicks never queue animations.
  const handleJumpToPage = useCallback((pageNumber: number) => {
    setTurnDirection(pageNumber - 1 >= pageIndex ? 'forward' : 'backward');
    setPageIndex(Math.max(0, Math.min(TOTAL_PAGES - 1, pageNumber - 1)));
  }, [pageIndex]);

  const handlePrev = useCallback(() => {
    setTurnDirection('backward');
    setPageIndex(page => stepPageIndex(page, -1, TOTAL_PAGES, singlePage));
  }, [singlePage]);

  const handleNext = useCallback(() => {
    setTurnDirection('forward');
    setPageIndex(page => stepPageIndex(page, 1, TOTAL_PAGES, singlePage));
  }, [singlePage]);

  // Support natural touch swipes without hijacking vertical scroll or wide tables.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const handleTouchStart = useCallback((event: React.TouchEvent<HTMLElement>) => {
    touchStart.current = null;
    if (event.touches.length !== 1 ||
        (event.target instanceof Element && event.target.closest('a, button, input, select, textarea, [data-horizontal-scroll], table'))) return;
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchEnd = useCallback((event: React.TouchEvent<HTMLElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 65 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) handleNext();
    else handlePrev();
  }, [handleNext, handlePrev]);

  const handleZoomIn = useCallback(() => {
    setZoom((z) => clampZoom(z + ZOOM_STEP));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => clampZoom(z - ZOOM_STEP));
  }, []);

  const handleZoomReset = useCallback(() => {
    setZoom(1);
  }, []);



  const handleToggleFullscreen = useCallback(async () => {
    const el = appShellRef.current ?? document.documentElement;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback visual state if iframe disallows fullscreen API
      setIsFullscreen((prev) => !prev);
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'Escape') {
        setTocOpen(false);
        setThumbsOpen(false);
        return;
      }
      if (tocOpen || thumbsOpen || (e.target instanceof Element && e.target.closest('[data-horizontal-scroll]'))) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        handleJumpToPage(1);
      } else if (e.key === 'End') {
        e.preventDefault();
        handleJumpToPage(TOTAL_PAGES);
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        handleZoomIn();
      } else if (e.key === '-') {
        e.preventDefault();
        handleZoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        handleZoomReset();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tocOpen, thumbsOpen, handleNext, handlePrev, handleJumpToPage, handleZoomIn, handleZoomOut, handleZoomReset]);

  const currentPageNumber = pageIndex + 1;
  const spreadLabel = computeSpreadLabel(pageIndex, TOTAL_PAGES, singlePage);
  const canGoPrev = stepPageIndex(pageIndex, -1, TOTAL_PAGES, singlePage) !== pageIndex;
  const canGoNext = stepPageIndex(pageIndex, 1, TOTAL_PAGES, singlePage) !== pageIndex;
  const currentMeta = CATALOGUE_PAGES[pageIndex] ?? CATALOGUE_PAGES[0];

  // Print scale maps 630px logical width cleanly to 210mm (~793.7px @ 96dpi)
  const printScale = 793.7 / PAGE_WIDTH;

  return (
    <div
      ref={appShellRef}
      className="h-full w-full flex flex-col overflow-hidden studio-desk-bg text-[#092653]"
    >
      {/* TOP BAR (strict 3-zone contract: Brand Wordmark | 4 clean links | 1 primary action) */}
      <header className="gv-no-print shrink-0 h-14 px-2 sm:px-6 lg:px-8 bg-white/95 border-b border-[#092653]/12 flex items-center justify-between gap-1 sm:gap-8 z-30">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleJumpToPage(1)}
          className="font-display text-[15px] sm:text-[16px] font-extrabold tracking-[-0.015em] text-[#092653] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#356D00] transition-colors"
        >
          GenVibe Solutions
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-6 text-[13px] font-medium text-[#475569]"
          aria-label="Catalogue sections"
        >
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            className="hover:text-[#092653] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#62C900]"
          >
            Contents
          </button>
          <button
            type="button"
            onClick={() => setThumbsOpen(true)}
            className="hover:text-[#092653] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#62C900]"
          >
            Thumbnails
          </button>
          <button
            type="button"
            onClick={() => handleJumpToPage(12)}
            className="hover:text-[#092653] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#62C900]"
          >
            Compare
          </button>
          <button
            type="button"
            onClick={() => handleJumpToPage(23)}
            className="hover:text-[#092653] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 border-transparent hover:border-[#62C900]"
          >
            Find Plan
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            aria-label="Open table of contents"
            className="md:hidden w-11 h-11 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 cursor-pointer"
          >
            <List className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setThumbsOpen(true)}
            aria-label="Open page thumbnails"
            className="md:hidden w-11 h-11 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 cursor-pointer"
          >
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => void print()}
            aria-label="Print or save PDF"
            className="w-11 h-11 justify-center sm:w-auto sm:h-auto px-2.5 sm:px-4 py-2 bg-[#092653] text-white text-[12px] font-display font-bold tracking-[0.04em] hover:bg-[#142D4E] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#8BD93B]" />
            <span className="hidden sm:inline">Print / PDF</span>
          </button>
        </div>
      </header>

      {mobileReader ? (
        <main ref={stageContainerRef} className="gv-no-print order-2 lg:order-none flex-1 min-h-0 flex flex-col"
          onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}
          onTouchCancel={() => { touchStart.current = null; }}>
          <div key={pageIndex} ref={readerRef} className="mobile-reader" aria-label={currentMeta.label} data-page-number={currentPageNumber}>
            <CataloguePageRenderer pageNumber={currentPageNumber} onNavigate={handleJumpToPage} />
          </div>
        </main>
      ) : (
      <main
        ref={stageContainerRef}
        className={`gv-no-print order-2 lg:order-none flex-1 min-h-0 relative flex items-center justify-center ${
          zoom > 1 ? 'overflow-auto' : 'overflow-hidden'
        } px-3 sm:px-8 py-3`}
        aria-label={`${BRAND_INFO.name} interactive catalogue reader`}
        onTouchStart={mobile ? handleTouchStart : undefined}
        onTouchEnd={mobile ? handleTouchEnd : undefined}
        onTouchCancel={() => { touchStart.current = null; }}
      >
        {/* Left Floating Turn Arrow */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={!canGoPrev}
          aria-label="Previous page"
          className={`hidden lg:flex absolute left-1 sm:left-4 lg:left-7 top-1/2 -translate-y-1/2 z-20 w-8 h-12 sm:w-12 sm:h-12 items-center justify-center bg-white/95 border border-[#092653]/18 shadow-md transition-all cursor-pointer ${
            canGoPrev
              ? 'text-[#092653] sm:hover:bg-[#092653] sm:hover:text-white sm:hover:border-[#092653] active:bg-[#092653] active:text-white'
              : 'text-[#94A3B8] opacity-35 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Render only the current spread for fast, predictable page turns. */}
        <FlipbookViewer
          isPortrait={singlePage}
          turnDirection={turnDirection}
          fitScale={dimensions.width / PAGE_WIDTH}
          pageIndex={pageIndex}
          zoom={zoom}
          onNavigateRequest={handleJumpToPage}
        />

        {/* Right Floating Turn Arrow */}
        <button
          type="button"
          onClick={handleNext}
          disabled={!canGoNext}
          aria-label="Next page"
          className={`hidden lg:flex absolute right-1 sm:right-4 lg:right-7 top-1/2 -translate-y-1/2 z-20 w-8 h-12 sm:w-12 sm:h-12 items-center justify-center bg-white/95 border border-[#092653]/18 shadow-md transition-all cursor-pointer ${
            canGoNext
              ? 'text-[#092653] sm:hover:bg-[#092653] sm:hover:text-white sm:hover:border-[#092653] active:bg-[#092653] active:text-white'
              : 'text-[#94A3B8] opacity-35 cursor-not-allowed'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </main>

      )}

      {/* BOTTOM READING TOOLBAR (compact single row, mobile-friendly touch targets) */}
      <footer className="gv-no-print order-1 lg:order-none shrink-0 h-13 px-1.5 sm:px-6 bg-white/95 border-t border-[#092653]/12 flex items-center justify-between gap-2 sm:gap-4 z-30">
        {/* Left: Return to Cover & Active Chapter label */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => handleJumpToPage(1)}
            disabled={pageIndex === 0}
            aria-label="Return to cover"
            className="w-10 h-10 hidden lg:flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
          >
            <Home className="w-4 h-4" />
          </button>
          <button type="button" onClick={() => setReadMode(value => !value)}
            aria-label={readMode ? 'Switch to book view' : 'Switch to reading view'}
            className="lg:hidden h-11 px-2 border border-[#092653]/15 text-[11px] font-semibold text-[#092653]">
            {readMode ? 'Book' : 'Read'}
          </button>
          <span className="hidden lg:inline-block text-[12px] font-medium text-[#5A6B82] truncate">
            {currentMeta.label}
          </span>
        </div>

        {/* Center: Page Turner & Counter (arrows hidden on phone — side arrows are shown on stage) */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label="Turn to previous page"
            className="flex min-w-10 h-11 items-center justify-center gap-0.5 px-1 text-[#092653] hover:bg-[#092653]/8 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-[11px] font-semibold lg:hidden">Prev</span>
          </button>

          <div
            data-testid="page-indicator"
            aria-live="polite"
            className="min-w-[65px] sm:min-w-[100px] text-center font-mono text-[12px] font-semibold tabular-nums text-[#092653]"
          >
            {spreadLabel}
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label="Turn to next page"
            className="flex min-w-10 h-11 items-center justify-center gap-0.5 px-1 text-[#092653] hover:bg-[#092653]/8 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <span className="text-[11px] font-semibold lg:hidden">Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Zoom & Fullscreen Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <div className="hidden lg:flex items-center gap-0.5 mr-1">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              className="w-9 h-9 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleZoomReset}
              aria-label="Reset zoom"
              className="px-2 h-9 font-mono text-[11px] font-semibold tabular-nums text-[#092653] hover:bg-[#092653]/6 cursor-pointer min-w-[46px]"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              className="w-9 h-9 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setThumbsOpen(true)}
            aria-label="Toggle thumbnails"
            className="hidden sm:flex w-9 h-9 items-center justify-center text-[#092653] hover:bg-[#092653]/6 cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            className="w-10 h-10 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 cursor-pointer"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </footer>

      {/* SLIDE-OVER DRAWERS */}
      <TableOfContentsDrawer
        open={tocOpen}
        currentPageNumber={currentPageNumber}
        onClose={() => setTocOpen(false)}
        onSelectPage={handleJumpToPage}
      />

      <ThumbnailsDrawer
        open={thumbsOpen}
        currentPageNumber={currentPageNumber}
        isPortrait={mobile || dimensions.isPortrait}
        onClose={() => setThumbsOpen(false)}
        onSelectPage={handleJumpToPage}
      />

      {/* DEDICATED A4 PRINT / PDF EXPORT DECK (rendered only when printing) */}
      {printing && <div id="catalogue-print" className="gv-print-deck" aria-hidden="true">
        {Array.from({ length: TOTAL_PAGES }).map((_, idx) => (
          <div key={idx} className="gv-print-page">
            <div
              style={{
                width: `${PAGE_WIDTH}px`,
                height: `${PAGE_HEIGHT}px`,
                transform: `scale(${printScale})`,
                transformOrigin: 'top left',
              }}
            >
              <CataloguePageRenderer pageNumber={idx + 1} interactive={false} />
            </div>
          </div>
        ))}
      </div>}
    </div>
  );
}
