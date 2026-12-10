import { useCallback, useEffect, useState } from 'react';

const STAGGER_DELAY_CLASSES = [
  'reveal-delay-0',
  'reveal-delay-1',
  'reveal-delay-2',
  'reveal-delay-3',
  'reveal-delay-4',
  'reveal-delay-5',
  'reveal-delay-6',
  'reveal-delay-7',
  'reveal-delay-8',
  'reveal-delay-9',
  'reveal-delay-10',
  'reveal-delay-11',
] as const;

export function getStaggerDelayClass(
  index: number,
  cycleLength: number = STAGGER_DELAY_CLASSES.length
): string {
  const safeIndex = Math.max(0, Math.floor(index)) % Math.max(1, cycleLength);
  return STAGGER_DELAY_CLASSES[safeIndex] ?? 'reveal-delay-0';
}

interface UseRevealInViewOptions {
  threshold?: number;
  rootMargin?: string;
}

export function useRevealInView<T extends HTMLElement>({
  threshold = 0.08,
  rootMargin = '0px 0px -24px 0px',
}: UseRevealInViewOptions = {}) {
  const [target, setTarget] = useState<T | null>(null);
  const [isRevealed, setIsRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (typeof IntersectionObserver === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const ref = useCallback((node: T | null) => {
    setTarget(node);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) {
      setIsRevealed(true);
      return;
    }
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsRevealed(true);
    };
    motionQuery.addEventListener('change', onMotionChange);
    return () => motionQuery.removeEventListener('change', onMotionChange);
  }, []);

  useEffect(() => {
    if (isRevealed || !target) return;
    if (typeof IntersectionObserver === 'undefined') {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [isRevealed, target, threshold, rootMargin]);

  return { ref, isRevealed };
}
