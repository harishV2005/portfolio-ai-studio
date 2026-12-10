import type { ReactNode } from 'react';
import { useTilt3D } from '../hooks/useTilt3D';

interface Tilt3DContainerProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  liftPx?: number;
  glareRoundedClass?: string;
}

export function Tilt3DContainer({
  children,
  className = '',
  maxTilt = 4.5,
  liftPx = -4,
  glareRoundedClass = 'rounded-md',
}: Tilt3DContainerProps) {
  const { ref, tiltHandlers } = useTilt3D<HTMLDivElement>({ maxTilt, liftPx });

  return (
    <div className="scene-3d">
      <div
        ref={ref}
        {...tiltHandlers}
        className={`card-3d relative ${className}`}
      >
        {children}
        <div
          aria-hidden="true"
          className={`card-3d-glare pointer-events-none absolute inset-0 ${glareRoundedClass}`}
        />
      </div>
    </div>
  );
}
