import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

export function Counter({ to, from = 0, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(from);

  useEffect(() => {
    if (!inView) return undefined;
    if (reduced) {
      setValue(to);
      return undefined;
    }
    const controls = animate(from, to, { duration: 1.6, ease: 'easeOut', onUpdate: setValue });
    return () => controls.stop();
  }, [inView, reduced, from, to]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">{value.toFixed(decimals)}{suffix}</span>
      <span className="sr-only">{to.toFixed(decimals)}{suffix}</span>
    </span>
  );
}
