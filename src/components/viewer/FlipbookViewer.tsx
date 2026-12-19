import React, { useEffect, useImperativeHandle, useRef, forwardRef } from 'react';
import { PageFlip } from 'page-flip';
import { TOTAL_PAGES } from '../../data/catalogue';
import { CataloguePageRenderer } from '../pages/CataloguePageRenderer';
import { PAGE_HEIGHT, PAGE_WIDTH } from '../pages/PageShell';

export interface FlipbookHandle {
  flipNext: () => void;
  flipPrev: () => void;
  turnToPage: (pageNumber: number) => void;
  flipToPage: (pageNumber: number) => void;
}

interface FlipbookViewerProps {
  isPortrait: boolean;
  fitScale: number;
  initialPageIndex: number;
  zoom: number;
  onPageChange: (pageIndex: number) => void;
  onNavigateRequest: (pageNumber: number) => void;
}

export const FlipbookViewer = forwardRef<FlipbookHandle, FlipbookViewerProps>(
  ({ isPortrait, fitScale, initialPageIndex, zoom, onPageChange, onNavigateRequest }, ref) => {
    const bookRootRef = useRef<HTMLDivElement | null>(null);
    const pageFlipRef = useRef<PageFlip | null>(null);
    const onPageChangeRef = useRef(onPageChange);
    onPageChangeRef.current = onPageChange;

    useImperativeHandle(ref, () => {
      const flipBackward = () => {
        const pf = pageFlipRef.current;
        if (!pf) return;
        const current = pf.getCurrentPageIndex();
        if (current <= 0) return;

        // StPageFlip bug workaround: in portrait mode boundsRect.left is -pageWidth,
        // but flipPrev() hardcodes x: 10 so convertToBook() lands near pageWidth + 10
        // and fails isPointOnCorners() when disableFlipByClick is enabled.
        if (pf.getOrientation() === 'portrait') {
          const fc = pf.getFlipController();
          const rect = pf.getBoundsRect();
          if (fc && rect) {
            fc.flip({ x: rect.left + 10, y: rect.height - 2 });
            return;
          }
          pf.turnToPrevPage();
          return;
        }

        pf.flipPrev('bottom');
      };

      return {
        flipNext: () => {
          pageFlipRef.current?.flipNext('bottom');
        },
        flipPrev: flipBackward,
        turnToPage: (pageNumber: number) => {
          const idx = Math.max(0, Math.min(TOTAL_PAGES - 1, pageNumber - 1));
          pageFlipRef.current?.turnToPage(idx);
        },
        flipToPage: (pageNumber: number) => {
          const idx = Math.max(0, Math.min(TOTAL_PAGES - 1, pageNumber - 1));
          const pf = pageFlipRef.current;
          if (!pf) return;
          const current = pf.getCurrentPageIndex();
          if (idx === current) return;
          if (pf.getOrientation() === 'portrait' && idx < current) {
            if (idx === current - 1) {
              flipBackward();
            } else {
              pf.turnToPage(idx);
            }
            return;
          }
          if (Math.abs(idx - current) <= 2) {
            pf.flip(idx, 'bottom');
          } else {
            pf.turnToPage(idx);
          }
        },
      };
    });

    useEffect(() => {
      const container = bookRootRef.current;
      if (!container || pageFlipRef.current) return;

      const pageElements = container.querySelectorAll<HTMLElement>('.gv-flip-page-node');
      if (!pageElements.length) return;

      const pf = new PageFlip(container, {
        width: PAGE_WIDTH,
        height: PAGE_HEIGHT,
        size: 'fixed',
        minWidth: PAGE_WIDTH,
        maxWidth: PAGE_WIDTH,
        minHeight: PAGE_HEIGHT,
        maxHeight: PAGE_HEIGHT,
        maxShadowOpacity: 0.44,
        showCover: true,
        mobileScrollSupport: false,
        usePortrait: isPortrait,
        flippingTime: 780,
        drawShadow: true,
        autoSize: false,
        startPage: initialPageIndex,
        useMouseEvents: true,
        swipeDistance: 24,
        clickEventForward: true,
        disableFlipByClick: true,
        showPageCorners: true,
      });

      pf.loadFromHTML(pageElements);

      pf.on('flip', (event) => {
        if (typeof event.data === 'number') {
          onPageChangeRef.current(event.data);
        }
      });

      pageFlipRef.current = pf;

      return () => {
        // Safely remove listeners without letting StPageFlip's destroy() wipe
        // the React-managed DOM subtree during strict/HMR checks.
        try {
          pf.off('flip');
        } catch {
          // Ignore cleanup errors
        }
        try {
          const anyPf = pf as unknown as { ui?: { destroy?: () => void } };
          anyPf.ui?.destroy?.();
        } catch {
          // Ignore cleanup errors
        }
        pageFlipRef.current = null;
      };
      // Mount once per orientation key (App keys this component by isPortrait)
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const logicalSpreadWidth = isPortrait ? PAGE_WIDTH : PAGE_WIDTH * 2;
    const totalScale = fitScale * zoom;
    const displayWidth = Math.round(logicalSpreadWidth * totalScale);
    const displayHeight = Math.round(PAGE_HEIGHT * totalScale);

    return (
      <div
        className="relative flex items-center justify-center shrink-0"
        style={{
          width: `${displayWidth}px`,
          height: `${displayHeight}px`,
        }}
      >
        <div
          className="gv-flipbook-wrapper gv-book-stack-shadow transition-transform duration-200 ease-out"
          style={{
            width: `${logicalSpreadWidth}px`,
            height: `${PAGE_HEIGHT}px`,
            transform: `scale(${totalScale})`,
            transformOrigin: 'center center',
            flexShrink: 0,
          }}
        >
          <div
            ref={bookRootRef}
            data-testid="flipbook-stage"
            style={{
              width: `${logicalSpreadWidth}px`,
              height: `${PAGE_HEIGHT}px`,
            }}
          >
            {Array.from({ length: TOTAL_PAGES }).map((_, i) => {
              const pageNumber = i + 1;
              const isCover = pageNumber === 1 || pageNumber === TOTAL_PAGES;
              const isLeft = !isCover && pageNumber % 2 === 0;
              return (
                <div
                  key={pageNumber}
                  data-density={isCover ? 'hard' : 'soft'}
                  className={`gv-flip-page-node gv-page-sheet relative ${
                    isCover
                      ? 'gv-page-cover'
                      : isLeft
                      ? 'gv-page-left'
                      : 'gv-page-right'
                  }`}
                  style={{
                    width: `${PAGE_WIDTH}px`,
                    height: `${PAGE_HEIGHT}px`,
                  }}
                >
                  <CataloguePageRenderer
                    pageNumber={pageNumber}
                    onNavigate={onNavigateRequest}
                    interactive
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }
);

FlipbookViewer.displayName = 'FlipbookViewer';
