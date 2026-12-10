import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';

interface UseTilt3DOptions {
  maxTilt?: number;
  liftPx?: number;
}

export function useTilt3D<T extends HTMLElement>({
  maxTilt = 7,
  liftPx = -4,
}: UseTilt3DOptions = {}) {
  const ref = useRef<T | null>(null);
  const canTiltRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');

    const updateCapability = () => {
      canTiltRef.current = !motionQuery.matches && pointerQuery.matches;
      if (!canTiltRef.current && ref.current) {
        ref.current.removeAttribute('data-tilting');
        ref.current.style.removeProperty('--tilt-rx');
        ref.current.style.removeProperty('--tilt-ry');
        ref.current.style.removeProperty('--tilt-ty');
        ref.current.style.removeProperty('--glare-opacity');
      }
    };

    updateCapability();
    motionQuery.addEventListener('change', updateCapability);
    pointerQuery.addEventListener('change', updateCapability);
    return () => {
      motionQuery.removeEventListener('change', updateCapability);
      pointerQuery.removeEventListener('change', updateCapability);
    };
  }, []);

  const onPointerMove = useCallback(
    (e: ReactPointerEvent<T>) => {
      const el = ref.current;
      if (!el || !canTiltRef.current || e.pointerType !== 'mouse') return;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

      const rx = (0.5 - py) * (maxTilt * 2);
      const ry = (px - 0.5) * (maxTilt * 2);

      el.setAttribute('data-tilting', 'true');
      el.style.setProperty('--tilt-rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--tilt-ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--tilt-ty', `${liftPx}px`);
      el.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--glare-opacity', '1');
    },
    [maxTilt, liftPx]
  );

  const onPointerLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.removeAttribute('data-tilting');
    el.style.setProperty('--tilt-rx', '0deg');
    el.style.setProperty('--tilt-ry', '0deg');
    el.style.setProperty('--tilt-ty', '0px');
    el.style.setProperty('--glare-opacity', '0');
  }, []);

  return {
    ref,
    tiltHandlers: {
      onPointerMove,
      onPointerLeave,
    },
  };
}
