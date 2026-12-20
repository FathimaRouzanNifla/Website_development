import { CATALOGUE_PAGES, RECOMMENDATION_OPTIONS, TOTAL_PAGES } from '../data/catalogue';
import type { RecommendationOption } from '../data/catalogue';

export const A4_RATIO = 210 / 297;
export const MIN_ZOOM = 0.8;
export const MAX_ZOOM = 1.6;
export const ZOOM_STEP = 0.15;

export interface BookDimensions {
  width: number;
  height: number;
  isPortrait: boolean;
}

/**
 * Computes optimal single-page A4 dimensions for the responsive reader.
 * Desktop displays a 2-page spread when viewport width >= 880px.
 * Mobile and narrow tablets display a single portrait A4 page.
 */
export function computeBookDimensions(
  containerWidth: number,
  containerHeight: number
): BookDimensions {
  const safeWidth = Math.max(containerWidth, 300);
  const safeHeight = Math.max(containerHeight, 400);
  const isPortrait = safeWidth < 900;

  if (isPortrait) {
    const maxW = Math.min(safeWidth - (safeWidth < 640 ? 58 : 28), 520);
    const maxH = Math.max(safeHeight - 24, 380);
    let width = maxW;
    let height = width / A4_RATIO;
    if (height > maxH) {
      height = maxH;
      width = height * A4_RATIO;
    }
    return {
      width: Math.round(width),
      height: Math.round(height),
      isPortrait: true,
    };
  }

  // Two-page spread on desktop: leave comfortable side space for arrow buttons
  const availableSpreadWidth = Math.max(safeWidth - 136, 560);
  const maxPageWidthByWidth = availableSpreadWidth / 2;
  const maxPageHeight = Math.max(safeHeight - 36, 460);

  let height = maxPageHeight;
  let width = height * A4_RATIO;

  if (width > maxPageWidthByWidth) {
    width = maxPageWidthByWidth;
    height = width / A4_RATIO;
  }

  // Keep desktop pages within comfortable luxury editorial dimensions
  if (height > 820) {
    height = 820;
    width = height * A4_RATIO;
  }

  return {
    width: Math.round(width),
    height: Math.round(height),
    isPortrait: false,
  };
}

export function clampZoom(zoom: number): number {
  const rounded = Math.round(zoom * 100) / 100;
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, rounded));
}

export function padPageNumber(pageNumber: number): string {
  return String(Math.max(1, Math.min(TOTAL_PAGES, pageNumber))).padStart(2, '0');
}

/**
 * Returns a human-friendly label for the currently visible page or spread.
 * Page index is 0-based.
 */
// Cover and back cover stand alone; inside spreads contain even/odd pages.
export function getVisiblePageNumbers(
  pageIndex: number, totalPages: number, isPortrait: boolean
): number[] {
  const current = Math.max(1, Math.min(totalPages, pageIndex + 1));
  if (isPortrait || current === 1 || current === totalPages) return [current];
  const left = current % 2 === 0 ? current : current - 1;
  return left + 1 < totalPages ? [left, left + 1] : [left];
}

// Use visible spread boundaries to move once per click, even after a direct jump.
export function stepPageIndex(
  pageIndex: number, direction: -1 | 1, totalPages: number, isPortrait: boolean
): number {
  const pages = getVisiblePageNumbers(pageIndex, totalPages, isPortrait);
  const target = direction === 1 ? pages[pages.length - 1] + 1 : pages[0] - 1;
  if (target < 1 || target > totalPages) return pageIndex;
  return getVisiblePageNumbers(target - 1, totalPages, isPortrait)[0] - 1;
}

export function computeSpreadLabel(
  pageIndex: number,
  totalPages: number,
  isPortrait: boolean
): string {
  const safeIndex = Math.max(0, Math.min(totalPages - 1, pageIndex));
  const current = safeIndex + 1;
  const totalStr = String(totalPages).padStart(2, '0');

  if (isPortrait || current === 1 || current === totalPages) {
    return `${String(current).padStart(2, '0')} / ${totalStr}`;
  }

  // Inside spreads align as even-odd pairs: (02–03), (04–05), ... (20–21)
  const leftPage = current % 2 === 0 ? current : current - 1;
  const rightPage = Math.min(leftPage + 1, totalPages);
  return `${String(leftPage).padStart(2, '0')}–${String(rightPage).padStart(2, '0')} / ${totalStr}`;
}

export function findRecommendation(optionId: string): RecommendationOption | undefined {
  return RECOMMENDATION_OPTIONS.find((item) => item.id === optionId);
}

export function getPageMeta(pageNumber: number) {
  return CATALOGUE_PAGES.find((p) => p.pageNumber === pageNumber);
}

export function groupTocSections() {
  const order: string[] = [];
  const map = new Map<string, typeof CATALOGUE_PAGES>();

  for (const item of CATALOGUE_PAGES) {
    if (!map.has(item.section)) {
      order.push(item.section);
      map.set(item.section, []);
    }
    map.get(item.section)!.push(item);
  }

  return order.map((section) => ({
    section,
    pages: map.get(section) ?? [],
  }));
}
