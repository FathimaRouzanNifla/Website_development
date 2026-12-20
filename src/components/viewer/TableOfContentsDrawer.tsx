import React from 'react';
import { useDialogFocus } from '../../utils/useDialogFocus';
import { X, ArrowRight } from 'lucide-react';
import { BRAND_INFO, TOTAL_PAGES } from '../../data/catalogue';
import { groupTocSections, padPageNumber } from '../../utils/flipbook';

interface TableOfContentsDrawerProps {
  open: boolean;
  currentPageNumber: number;
  onClose: () => void;
  onSelectPage: (pageNumber: number) => void;
}

export const TableOfContentsDrawer: React.FC<TableOfContentsDrawerProps> = ({
  open,
  currentPageNumber,
  onClose,
  onSelectPage,
}) => {
  const dialogRef = useDialogFocus(open);
  if (!open) return null;

  const sections = groupTocSections();

  return (
    <div
      className="fixed inset-0 z-50 flex gv-no-print"
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Table of contents"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close table of contents"
        onClick={onClose}
        tabIndex={-1}
        className="flex-1 bg-[#092653]/35 backdrop-blur-[2px] cursor-pointer"
      />

      {/* Side Drawer */}
      <aside className="w-full max-w-[400px] bg-white border-l border-[#092653]/14 shadow-2xl flex flex-col h-full">
        <div className="px-6 py-5 border-b border-[#092653]/12 flex items-center justify-between gap-4 bg-[#F7F9F5]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#356D00] font-semibold">
              {BRAND_INFO.name}
            </p>
            <h2 className="font-display text-[20px] font-extrabold text-[#092653] mt-0.5">
              Table of Contents
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close table of contents"
            className="w-10 h-10 flex items-center justify-center text-[#092653] hover:bg-[#092653]/8 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav
          className="flex-1 overflow-y-auto gv-scroll-thin px-6 py-5 space-y-6"
          aria-label="Publication chapters"
        >
          {sections.map((group) => (
            <div key={group.section}>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A6B82] border-b border-[#092653]/12 pb-1.5 mb-2">
                {group.section}
              </p>
              <ul className="space-y-1">
                {group.pages.map((page) => {
                  const active = page.pageNumber === currentPageNumber;
                  return (
                    <li key={page.pageNumber}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPage(page.pageNumber);
                          onClose();
                        }}
                        className={`w-full text-left px-3 py-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#092653] text-white'
                            : 'hover:bg-[#F7F9F5] text-[#092653]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`font-mono text-[11px] font-semibold tabular-nums shrink-0 ${
                              active ? 'text-[#8BD93B]' : 'text-[#62C900]'
                            }`}
                          >
                            {padPageNumber(page.pageNumber)}
                          </span>
                          <div className="min-w-0">
                            <p className="font-display text-[13.5px] font-bold truncate">
                              {page.label}
                            </p>
                            <p
                              className={`text-[11px] truncate ${
                                active ? 'text-white/70' : 'text-[#5A6B82]'
                              }`}
                            >
                              {page.shortTitle}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-3.5 h-3.5 shrink-0 ${
                            active ? 'text-[#8BD93B]' : 'text-[#94A3B8]'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="px-6 py-4 border-t border-[#092653]/12 bg-[#F7F9F5] text-[11px] text-[#5A6B82] flex items-center justify-between">
          <span>2026–2027 Edition</span>
          <span className="font-mono text-[#092653]">{TOTAL_PAGES} Pages · A4</span>
        </div>
      </aside>
    </div>
  );
};
