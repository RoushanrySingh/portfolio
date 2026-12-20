import { useEffect } from 'react';

// Marks an element data-live="true|false" depending on whether it is near the screen.
// CSS pauses every animation inside it while it is off screen. No React re-renders.
export function useLive(ref, margin = '120px') {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    el.dataset.live = 'false';
    const io = new IntersectionObserver(([e]) => { el.dataset.live = String(e.isIntersecting); }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, margin]);
}
