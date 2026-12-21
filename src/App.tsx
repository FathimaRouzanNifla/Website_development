import React, { useCallback, useEffect, useRef, useState } from 'react';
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
import type { FlipbookHandle } from './components/viewer/FlipbookViewer';
import { MobileReadView } from './components/viewer/MobileReadView';
import { TableOfContentsDrawer } from './components/viewer/TableOfContentsDrawer';
import { ThumbnailsDrawer } from './components/viewer/ThumbnailsDrawer';
import {
  MAX_ZOOM,
  MIN_ZOOM,
  ZOOM_STEP,
  clampZoom,
  computeBookDimensions,
  computeSpreadLabel,
} from './utils/flipbook';
import type { BookDimensions } from './utils/flipbook';

export default function App() {
  const viewerRef = useRef<FlipbookHandle | null>(null);
  const stageContainerRef = useRef<HTMLDivElement | null>(null);
  const appShellRef = useRef<HTMLDivElement | null>(null);

  const [pageIndex, setPageIndex] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [thumbsOpen, setThumbsOpen] = useState(false);
  const [mobileViewMode, setMobileViewMode] = useState<'read' | 'book'>('book');
  const [dimensions, setDimensions] = useState<BookDimensions>(() =>
    typeof window !== 'undefined'
      ? computeBookDimensions(window.innerWidth, window.innerHeight - 130)
      : { width: 460, height: 650, isPortrait: false }
  );

  // Resize observer keeps A4 book aspect exact across desktop & mobile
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
  }, []);

  // Track native fullscreen changes
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const isMobileReadMode = dimensions.isPortrait && mobileViewMode === 'read';

  const handleJumpToPage = useCallback(
    (pageNumber: number) => {
      const clamped = Math.max(1, Math.min(TOTAL_PAGES, pageNumber));
      if (!isMobileReadMode) {
        viewerRef.current?.flipToPage(clamped);
      }
      setPageIndex(clamped - 1);
    },
    [isMobileReadMode]
  );

  const handlePrev = useCallback(() => {
    if (isMobileReadMode) {
      setPageIndex((i) => Math.max(0, i - 1));
      return;
    }
    viewerRef.current?.flipPrev();
  }, [isMobileReadMode]);

  const handleNext = useCallback(() => {
    if (isMobileReadMode) {
      setPageIndex((i) => Math.min(TOTAL_PAGES - 1, i + 1));
      return;
    }
    viewerRef.current?.flipNext();
  }, [isMobileReadMode]);

  const handleZoomIn = useCallback(() => {
    setZoom((z) => clampZoom(z + ZOOM_STEP));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => clampZoom(z - ZOOM_STEP));
  }, []);

  const handleZoomReset = useCallback(() => {
    setZoom(1);
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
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
      if (tocOpen || thumbsOpen) return;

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
  const spreadLabel = computeSpreadLabel(pageIndex, TOTAL_PAGES, dimensions.isPortrait);
  const canGoPrev = pageIndex > 0;
  const canGoNext = pageIndex < TOTAL_PAGES - 1;
  const currentMeta = CATALOGUE_PAGES[pageIndex] ?? CATALOGUE_PAGES[0];

  // Print scale maps 630px logical width cleanly to 210mm (~793.7px @ 96dpi)
  const printScale = 793.7 / PAGE_WIDTH;

  return (
    <div
      ref={appShellRef}
      className="h-[100dvh] w-full flex flex-col overflow-hidden studio-desk-bg text-[#092653]"
    >
      {/* TOP BAR (strict 3-zone contract: Brand Wordmark | 4 clean links | 1 primary action) */}
      <header className="gv-no-print shrink-0 h-14 [@media(max-height:500px)]:h-11 px-3 sm:px-6 lg:px-8 bg-white/95 backdrop-blur-sm border-b border-[#092653]/12 flex items-center justify-between gap-2 sm:gap-8 z-30">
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
          className="hidden min-[900px]:flex items-center gap-6 text-[13px] font-medium text-[#475569]"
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
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setTocOpen(true)}
            aria-label="Open table of contents"
            className="min-[900px]:hidden w-9 h-9 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 cursor-pointer"
          >
            <List className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setThumbsOpen(true)}
            aria-label="Open page thumbnails"
            className="min-[900px]:hidden w-9 h-9 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 cursor-pointer"
          >
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="px-3 sm:px-4 py-2 bg-[#092653] text-white text-[12px] font-display font-bold tracking-[0.04em] hover:bg-[#142D4E] transition-colors inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#8BD93B]" />
            <span>
              <span className="hidden min-[400px]:inline">Print / </span>PDF
            </span>
          </button>
        </div>
      </header>

      {/* MOBILE & PORTRAIT TOP CONTROL BAR: Read / Book Mode Toggle (left) + Prev / Counter / Next (right) */}
      <div
        className="gv-no-print min-[900px]:hidden shrink-0 px-2.5 sm:px-5 py-2 [@media(max-height:500px)]:py-1 bg-[#F7F9F5] border-b border-[#092653]/12 flex items-center justify-between gap-1.5 sm:gap-2 z-20"
        role="toolbar"
        aria-label="Mobile page controls"
      >
        {/* Read Mode vs Book Mode Segmented Toggle */}
        <div
          className="inline-flex items-center p-0.5 bg-white border border-[#092653]/18 shrink-0"
          role="group"
          aria-label="View mode"
        >
          <button
            type="button"
            onClick={() => setMobileViewMode('read')}
            aria-pressed={mobileViewMode === 'read'}
            className={`h-8 px-2.5 sm:px-3 text-[11px] sm:text-[12px] font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
              mobileViewMode === 'read'
                ? 'bg-[#092653] text-white'
                : 'text-[#475569] hover:text-[#092653]'
            }`}
          >
            Read
          </button>
          <button
            type="button"
            onClick={() => setMobileViewMode('book')}
            aria-pressed={mobileViewMode === 'book'}
            className={`h-8 px-2.5 sm:px-3 text-[11px] sm:text-[12px] font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
              mobileViewMode === 'book'
                ? 'bg-[#092653] text-white'
                : 'text-[#475569] hover:text-[#092653]'
            }`}
          >
            Book
          </button>
        </div>

        {/* Top Previous / Counter / Next */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label="Previous page"
            className={`h-9 px-2 sm:px-3 inline-flex items-center gap-0.5 sm:gap-1 border text-[11px] sm:text-[12px] font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
              canGoPrev
                ? 'bg-white border-[#092653]/20 text-[#092653] active:bg-[#092653] active:text-white'
                : 'bg-white/60 border-[#092653]/10 text-[#94A3B8] opacity-55 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-4 h-4 shrink-0" />
            <span>Prev</span>
          </button>

          <span
            data-testid="mobile-page-indicator"
            aria-live="polite"
            className="min-w-[48px] sm:min-w-[60px] text-center font-mono text-[11px] sm:text-[12px] font-semibold tabular-nums text-[#092653]"
          >
            {spreadLabel}
          </span>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label="Next page"
            className={`h-9 px-2 sm:px-3 inline-flex items-center gap-0.5 sm:gap-1 border text-[11px] sm:text-[12px] font-display font-bold transition-colors cursor-pointer whitespace-nowrap ${
              canGoNext
                ? 'bg-white border-[#092653]/20 text-[#092653] active:bg-[#092653] active:text-white'
                : 'bg-white/60 border-[#092653]/10 text-[#94A3B8] opacity-55 cursor-not-allowed'
            }`}
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>

      {/* MAIN INTERACTIVE STAGE (Flat Read Mode on mobile OR 3D Flipbook) */}
      <main
        ref={stageContainerRef}
        className={`gv-no-print flex-1 min-h-0 relative flex ${
          isMobileReadMode
            ? 'items-stretch justify-center overflow-hidden bg-white p-0'
            : `items-center justify-center ${zoom > 1 ? 'overflow-auto' : 'overflow-hidden'} px-3 sm:px-8 py-3 [@media(max-height:500px)]:py-1.5`
        }`}
        aria-label={`${BRAND_INFO.name} ${isMobileReadMode ? 'catalogue reading view' : 'interactive 3D catalogue flipbook'}`}
      >
        {/* Left Floating Turn Arrow (Desktop) */}
        <button
          type="button"
          onClick={handlePrev}
          disabled={!canGoPrev}
          aria-label="Previous page"
          className={`hidden min-[900px]:flex absolute left-4 lg:left-7 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center bg-white/95 backdrop-blur-sm border border-[#092653]/18 shadow-md transition-all cursor-pointer ${
            canGoPrev
              ? 'text-[#092653] hover:bg-[#092653] hover:text-white hover:border-[#092653]'
              : 'text-[#94A3B8] opacity-35 cursor-not-allowed'
          }`}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {isMobileReadMode ? (
          <MobileReadView
            pageNumber={currentPageNumber}
            onNavigateRequest={handleJumpToPage}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        ) : (
          /* Genuine 3D Page-Flip Engine */
          <div
            className="transition-transform duration-300 ease-out flex items-center justify-center"
            style={{
              transform:
                !dimensions.isPortrait && pageIndex === 0
                  ? `translateX(-${Math.round((dimensions.width * zoom) / 2)}px)`
                  : !dimensions.isPortrait && pageIndex === TOTAL_PAGES - 1
                  ? `translateX(${Math.round((dimensions.width * zoom) / 2)}px)`
                  : 'translateX(0px)',
            }}
          >
            <FlipbookViewer
              key={dimensions.isPortrait ? 'portrait' : 'spread'}
              ref={viewerRef}
              isPortrait={dimensions.isPortrait}
              fitScale={dimensions.width / PAGE_WIDTH}
              initialPageIndex={pageIndex}
              zoom={zoom}
              onPageChange={setPageIndex}
              onNavigateRequest={handleJumpToPage}
            />
          </div>
        )}

        {/* Right Floating Turn Arrow (Desktop) */}
        <button
          type="button"
          onClick={handleNext}
          disabled={!canGoNext}
          aria-label="Next page"
          className={`hidden min-[900px]:flex absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 z-20 w-12 h-12 items-center justify-center bg-white/95 backdrop-blur-sm border border-[#092653]/18 shadow-md transition-all cursor-pointer ${
            canGoNext
              ? 'text-[#092653] hover:bg-[#092653] hover:text-white hover:border-[#092653]'
              : 'text-[#94A3B8] opacity-35 cursor-not-allowed'
          }`}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </main>

      {/* BOTTOM READING TOOLBAR (compact single row, mobile-friendly touch targets) */}
      <footer className="gv-no-print shrink-0 h-13 [@media(max-height:500px)]:h-11 px-2.5 sm:px-6 bg-white/95 backdrop-blur-sm border-t border-[#092653]/12 flex items-center justify-between gap-2 sm:gap-4 z-30">
        {/* Left: Return to Cover & Active Chapter label */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => handleJumpToPage(1)}
            disabled={pageIndex === 0}
            aria-label="Return to cover"
            className="w-10 h-10 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
          >
            <Home className="w-4 h-4" />
          </button>
          <span className="hidden lg:inline-block text-[12px] font-medium text-[#5A6B82] truncate">
            {currentMeta.label}
          </span>
        </div>

        {/* Center: Desktop Page Turner & Counter / Mobile Active Section Label */}
        <div className="flex items-center gap-1 sm:gap-2 min-w-0">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canGoPrev}
            aria-label="Turn to previous page"
            className="hidden min-[900px]:flex w-10 h-10 items-center justify-center text-[#092653] hover:bg-[#092653]/8 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            data-testid="page-indicator"
            aria-live="polite"
            className="hidden min-[900px]:block min-w-[100px] text-center font-mono text-[12px] font-semibold tabular-nums text-[#092653]"
          >
            {spreadLabel}
          </div>

          <span
            className={`min-[900px]:hidden text-[12px] font-medium text-[#5A6B82] truncate ${
              !isMobileReadMode ? 'hidden min-[440px]:inline' : ''
            }`}
          >
            {currentMeta.label}
          </span>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canGoNext}
            aria-label="Turn to next page"
            className="hidden min-[900px]:flex w-10 h-10 items-center justify-center text-[#092653] hover:bg-[#092653]/8 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Right: Zoom & Fullscreen Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <div
            className={`${
              isMobileReadMode ? 'hidden min-[900px]:flex' : 'flex'
            } items-center gap-0.5 mr-0.5 sm:mr-1`}
          >
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleZoomReset}
              aria-label="Reset zoom"
              className="px-1.5 sm:px-2 h-8 sm:h-9 font-mono text-[11px] font-semibold tabular-nums text-[#092653] hover:bg-[#092653]/6 cursor-pointer min-w-[40px] sm:min-w-[46px]"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-[#092653] hover:bg-[#092653]/6 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setThumbsOpen(true)}
            aria-label="Toggle thumbnails"
            className="hidden min-[900px]:flex w-9 h-9 items-center justify-center text-[#092653] hover:bg-[#092653]/6 cursor-pointer"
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
        isPortrait={dimensions.isPortrait}
        onClose={() => setThumbsOpen(false)}
        onSelectPage={handleJumpToPage}
      />

      {/* DEDICATED A4 PRINT / PDF EXPORT DECK (rendered only when printing) */}
      <div className="gv-print-deck" aria-hidden="true">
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
      </div>
    </div>
  );
}
