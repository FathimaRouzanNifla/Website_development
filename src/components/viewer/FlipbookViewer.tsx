import React from 'react';
import { TOTAL_PAGES } from '../../data/catalogue';
import { getVisiblePageNumbers } from '../../utils/flipbook';
import { CataloguePageRenderer } from '../pages/CataloguePageRenderer';
import { PAGE_HEIGHT, PAGE_WIDTH } from '../pages/PageShell';

interface FlipbookViewerProps {
  isPortrait: boolean;
  turnDirection: 'forward' | 'backward';
  fitScale: number;
  pageIndex: number;
  zoom: number;
  onNavigateRequest: (pageNumber: number) => void;
}

// Keep the printed A4 book layout, but mount only the pages currently visible.
export const FlipbookViewer = React.memo(function FlipbookViewer({
  isPortrait, turnDirection, fitScale, pageIndex, zoom, onNavigateRequest,
}: FlipbookViewerProps) {
  const pages = getVisiblePageNumbers(pageIndex, TOTAL_PAGES, isPortrait);
  const scale = fitScale * zoom;
  const logicalWidth = PAGE_WIDTH * pages.length;
  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: Math.round(logicalWidth * scale), height: Math.round(PAGE_HEIGHT * scale) }}
    >
      <div
        data-testid="flipbook-stage"
        className={`gv-book-stack-shadow gv-turn-${turnDirection} flex shrink-0`}
        style={{
          width: logicalWidth,
          height: PAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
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
