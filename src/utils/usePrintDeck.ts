import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

// Create the full print deck only when needed, rather than duplicating every page on load.
export function usePrintDeck() {
  const [printing, setPrinting] = useState(false);
  const busy = useRef(false);

  const print = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    flushSync(() => setPrinting(true));
    try {
      const images = Array.from(document.querySelectorAll<HTMLImageElement>('#catalogue-print img'));
      // Lazy images in a hidden print deck must be made eager before waiting for them.
      images.forEach(image => { image.loading = 'eager'; });
      await Promise.race([
        Promise.allSettled([document.fonts.ready, ...images.map(image => image.decode())]),
        new Promise(resolve => setTimeout(resolve, 5000)),
      ]);
      window.print();
    } finally {
      busy.current = false;
    }
  }, []);

  useEffect(() => {
    const prepare = () => flushSync(() => setPrinting(true));
    const finish = () => { busy.current = false; setPrinting(false); };
    const keyboard = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'p') {
        event.preventDefault();
        void print();
      }
    };
    window.addEventListener('beforeprint', prepare);
    window.addEventListener('afterprint', finish);
    window.addEventListener('keydown', keyboard);
    return () => {
      window.removeEventListener('beforeprint', prepare);
      window.removeEventListener('afterprint', finish);
      window.removeEventListener('keydown', keyboard);
    };
  }, [print]);
  return { printing, print };
}
