import React from 'react';
import { useBookDrag } from '../../utils/useBookDrag';
import { TOTAL_PAGES } from '../../data/catalogue';
import { getVisiblePageNumbers, stepPageIndex } from '../../utils/flipbook';
import { CataloguePageRenderer } from '../pages/CataloguePageRenderer';
import { PAGE_HEIGHT, PAGE_WIDTH } from '../pages/PageShell';

interface FlipbookViewerProps {
  isPortrait: boolean;
  turnDirection: 'forward' | 'backward';
  fitScale: number;
  pageIndex: number;
  zoom: number;
  onNavigateRequest: (pageNumber: number) => void;
  onPrevious: () => void;
  onNext: () => void;
}

// Keep the printed A4 book layout, but mount only the pages currently visible.
export const FlipbookViewer = React.memo(function FlipbookViewer({
  isPortrait, turnDirection, fitScale, pageIndex, zoom, onNavigateRequest, onPrevious, onNext,
}: FlipbookViewerProps) {
  const pages = getVisiblePageNumbers(pageIndex, TOTAL_PAGES, isPortrait);
  const scale = fitScale * zoom;
  const logicalWidth = PAGE_WIDTH * pages.length;
  const canGoPrev = stepPageIndex(pageIndex, -1, TOTAL_PAGES, isPortrait) !== pageIndex;
  const canGoNext = stepPageIndex(pageIndex, 1, TOTAL_PAGES, isPortrait) !== pageIndex;
  const { dragDirection, dragHandlers } = useBookDrag({ canGoNext, canGoPrev, onNext, onPrevious });
  const previewPages = dragDirection
    ? getVisiblePageNumbers(stepPageIndex(pageIndex, dragDirection === 'forward' ? 1 : -1, TOTAL_PAGES, isPortrait), TOTAL_PAGES, isPortrait)
    : [];
  const previewPage = dragDirection === 'forward' ? previewPages.at(-1) : previewPages[0];
  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: Math.round(logicalWidth * scale), height: Math.round(PAGE_HEIGHT * scale) }}
    >
      <div
        data-testid="flipbook-stage"
        className={`gv-book-stack-shadow gv-book-draggable gv-turn-${turnDirection} relative flex shrink-0`}
        title="Drag a page left or right to turn it" {...dragHandlers}
        style={{
          width: logicalWidth,
          height: PAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {dragDirection && previewPage !== undefined && (
          <div className="gv-drag-underpage" inert aria-hidden="true"
            style={{ left: dragDirection === 'forward' ? PAGE_WIDTH * (pages.length - 1) : 0, width: PAGE_WIDTH, height: PAGE_HEIGHT }}>
            <CataloguePageRenderer pageNumber={previewPage} interactive={false} />
          </div>
        )}
        {pages.map((pageNumber, index) => (
          <div
            key={pageNumber}
            data-page-number={pageNumber}
            className={`gv-page-sheet relative shrink-0 ${pages.length === 1 ? 'gv-page-cover' : index === 0 ? 'gv-page-left' : 'gv-page-right'}`}
            style={{ width: PAGE_WIDTH, height: PAGE_HEIGHT }}
          >
            <CataloguePageRenderer pageNumber={pageNumber} onNavigate={onNavigateRequest} interactive />
          </div>
        ))}
      </div>
    </div>
  );
});
