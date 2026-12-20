import { useEffect, useState } from 'react';

const QUERY = '(max-width: 1023px)';

// Match the layout breakpoint and also react to rotation and window resizing.
export function useMobileReader() {
  const [mobile, setMobile] = useState(() => window.matchMedia(QUERY).matches);
  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const update = () => setMobile(media.matches);
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);
  return mobile;
}
