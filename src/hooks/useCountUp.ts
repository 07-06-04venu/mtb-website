import { useEffect, useState } from 'react';
import { useInView } from './useInView';

/**
 * Counts from 0 to `target` once the element scrolls into view.
 * Respects prefers-reduced-motion (renders the final value instantly).
 */
export function useCountUp(target: number, duration = 1400) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [value, setValue] = useState(0);
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!inView || reducedMotion) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration, reducedMotion]);

  // Reduced-motion users see the final value instantly instead of the count-up.
  return { ref, value: reducedMotion ? target : value };
}
