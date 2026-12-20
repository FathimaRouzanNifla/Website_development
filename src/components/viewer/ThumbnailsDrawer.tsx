import React from 'react';
import { useDialogFocus } from '../../utils/useDialogFocus';
import { X } from 'lucide-react';
import { CATALOGUE_PAGES, TOTAL_PAGES } from '../../data/catalogue';
import { padPageNumber } from '../../utils/flipbook';
import { CataloguePageRenderer } from '../pages/CataloguePageRenderer';
import { PAGE_HEIGHT, PAGE_WIDTH } from '../pages/PageShell';

interface ThumbnailsDrawerProps {
  open: boolean;
  currentPageNumber: number;
  isPortrait: boolean;
  onClose: () => void;
  onSelectPage: (pageNumber: number) => void;
}

const THUMB_WIDTH = 132;
const THUMB_SCALE = THUMB_WIDTH / PAGE_WIDTH;
const THUMB_HEIGHT = Math.round(PAGE_HEIGHT * THUMB_SCALE);

export const ThumbnailsDrawer: React.FC<ThumbnailsDrawerProps> = ({
  open,
  currentPageNumber,
  isPortrait,
  onClose,
  onSelectPage,
}) => {
  const dialogRef = useDialogFocus(open);
  if (!open) return null;

  const isCurrentSpreadPage = (pageNum: number) => {
    if (isPortrait || currentPageNumber === 1 || currentPageNumber === TOTAL_PAGES) {
      return pageNum === currentPageNumber;
    }
    const left = currentPageNumber % 2 === 0 ? currentPageNumber : currentPageNumber - 1;
    return pageNum === left || pageNum === left + 1;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end gv-no-print"
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Page thumbnails"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close page thumbnails"
        onClick={onClose}
        tabIndex={-1}
        className="flex-1 bg-[#092653]/35 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Bottom Thumbnail Strip Panel */}
      <section className="bg-white border-t border-[#092653]/16 shadow-2xl px-4 sm:px-8 py-5 max-h-[72vh] flex flex-col">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#092653]/10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#356D00] font-semibold">
              Visual Index
            </p>
            <h2 className="font-display text-[18px] font-extrabold text-[#092653]">
              Page Thumbnails ({TOTAL_PAGES} Pages)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close page thumbnails"
            className="w-10 h-10 flex items-center justify-center text-[#092653] hover:bg-[#092653]/8 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="pt-4 pb-2 overflow-x-auto gv-scroll-thin flex gap-4 items-start">
          {CATALOGUE_PAGES.map((page) => {
            const active = isCurrentSpreadPage(page.pageNumber);
            return (
              <button
                key={page.pageNumber}
                type="button"
                onClick={() => {
                  onSelectPage(page.pageNumber);
                  onClose();
                }}
                aria-label={`Jump to page ${page.pageNumber}: ${page.label}`}
                className="group shrink-0 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#62C900] focus-visible:outline-offset-2"
              >
                <div
                  className={`relative overflow-hidden bg-white transition-transform duration-150 group-hover:-translate-y-1 ${
                    active
                      ? 'ring-2 ring-[#62C900] shadow-lg'
                      : 'ring-1 ring-[#092653]/16 shadow-sm group-hover:ring-[#092653]/45'
                  }`}
                  style={{ width: `${THUMB_WIDTH}px`, height: `${THUMB_HEIGHT}px` }}
                >
                  <div
                    className="pointer-events-none select-none"
                    style={{
                      width: `${PAGE_WIDTH}px`,
                      height: `${PAGE_HEIGHT}px`,
                      transform: `scale(${THUMB_SCALE})`,
                      transformOrigin: 'top left',
                    }}
                  >
                    <CataloguePageRenderer pageNumber={page.pageNumber} interactive={false} />
                  </div>
                </div>
                <div className="mt-2 w-[132px]">
                  <p className="font-mono text-[10px] font-semibold text-[#356D00] tabular-nums">
                    {padPageNumber(page.pageNumber)}
                  </p>
                  <p
                    className={`font-display text-[11.5px] font-bold truncate ${
                      active ? 'text-[#092653]' : 'text-[#334155]'
                    }`}
                  >
                    {page.label}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
