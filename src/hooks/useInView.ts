import { useEffect, useRef, useState } from 'react';

/**
 * Observes an element and reports whether it has entered the viewport.
 * Powers all scroll-reveal animations.
 */
export function useInView<T extends HTMLElement>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  // Browsers without IntersectionObserver render content immediately.
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -48px 0px', ...options },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [options, inView]);

  return { ref, inView };
}
