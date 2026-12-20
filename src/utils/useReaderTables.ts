import { useEffect, useRef } from 'react';

// Let customers scroll wide pricing tables with touch or a keyboard.
export function useReaderTables(page: number, mobile: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reader = ref.current;
    if (!mobile || !reader) return;
    const tables = Array.from(reader.querySelectorAll('table'));
    const update = () => {
      for (const table of tables) {
        const container = table.parentElement;
        if (!container) continue;
        if (table.scrollWidth > container.clientWidth + 1) {
          container.tabIndex = 0;
          container.setAttribute('role', 'region');
          container.setAttribute('aria-label', 'Scrollable pricing table');
          container.dataset.horizontalScroll = 'true';
        } else if (container.dataset.horizontalScroll) {
          container.removeAttribute('tabindex');
          container.removeAttribute('role');
          container.removeAttribute('aria-label');
          delete container.dataset.horizontalScroll;
        }
      }
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(reader);
    return () => observer.disconnect();
  }, [page, mobile]);
  return ref;
}
