import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  CORE_FOUNDATION_SKILLS,
  TECH_ORBIT_ITEMS,
  TechLogo,
  type SkillGroup,
  type SkillProficiency,
} from './TechLogo';
import { getStaggerDelayClass, useRevealInView } from '../hooks/useRevealInView';
import { useTilt3D } from '../hooks/useTilt3D';

type SkillFilter = 'all' | SkillGroup;

interface DirectorySkill {
  id: string;
  name: string;
  category: string;
  proficiency: SkillProficiency;
  group: SkillGroup;
  description: string;
  orbitIndex: number | null;
  monogram?: string;
}

const FILTER_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'ai-tools', label: 'AI & Tooling' },
  { id: 'cs', label: 'CS Foundations' },
];

function getProficiencyBars(level: SkillProficiency): number {
  if (level === 'Core') return 3;
  if (level === 'Proficient') return 2;
  return 1;
}

interface SkillIndexCardProps {
  skill: DirectorySkill;
  isPinned: boolean;
  isRevealed: boolean;
  delayClass: string;
  onSelect: () => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

function SkillIndexCard({
  skill,
  isPinned,
  isRevealed,
  delayClass,
  onSelect,
  onHoverStart,
  onHoverEnd,
}: SkillIndexCardProps) {
  const { ref, tiltHandlers } = useTilt3D<HTMLButtonElement>({ maxTilt: 7.5, liftPx: -4 });
  const bars = getProficiencyBars(skill.proficiency);

  return (
    <div
      data-revealed={isRevealed ? 'true' : 'false'}
      className={`reveal-item ${delayClass} flex`}
    >
      <button
        ref={ref}
        {...tiltHandlers}
        type="button"
        onClick={onSelect}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        onFocus={onHoverStart}
        onBlur={onHoverEnd}
        aria-expanded={isPinned}
        className={`card-3d group relative w-full text-left p-5 border-r border-b border-light-outline dark:border-dark-outline hover:z-10 focus-visible:z-10 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-strong flex flex-col justify-between gap-4 min-h-[136px] hover:shadow-[0_18px_30px_-14px_rgba(16,185,129,0.22)] dark:hover:shadow-[0_18px_30px_-14px_rgba(16,185,129,0.28)] ${
          isPinned
            ? 'bg-light-surface dark:bg-dark-surface'
            : 'bg-light-surface-container-low dark:bg-dark-surface-container-low hover:bg-light-surface dark:hover:bg-dark-surface'
        }`}
      >
      {/* Clipped Specular Glare + Smooth Top Accent Line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <span className="card-3d-glare absolute inset-0" />
        <span
          className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent-strong via-gold-strong to-emerald-strong dark:from-accent dark:via-gold dark:to-emerald-glow origin-left transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            isPinned
              ? 'scale-x-100'
              : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
          }`}
        />
      </span>

      {/* Top Row: Logo/Monogram + Skill Title + Hover Proficiency Signal */}
      <div className="card-3d-depth-1 relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface flex items-center justify-center shrink-0 text-light-on-surface dark:text-dark-on-surface transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 motion-reduce:transform-none">
            {skill.orbitIndex !== null ? (
              <TechLogo id={skill.id} className="w-5 h-5" />
            ) : (
              <span className="font-mono text-xs font-semibold tracking-tight">
                {skill.monogram}
              </span>
            )}
          </div>
          <span className="font-headline text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface leading-snug">
            {skill.name}
          </span>
        </div>

        {/* Proficiency tier smoothly reveals on hover/focus/pin */}
        <div
          className={`skill-card-proficiency flex flex-col items-end gap-1 shrink-0 pt-0.5 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            isPinned
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0'
          }`}
        >
          <span className="font-mono text-xs font-semibold text-accent-strong dark:text-accent whitespace-nowrap">
            {skill.proficiency}
          </span>
          <span className="flex items-center gap-0.5" aria-hidden="true">
            {[1, 2, 3].map((step) => (
              <span
                key={step}
                className={`h-1 w-2.5 rounded-xs ${
                  step <= bars
                    ? 'bg-accent-strong dark:bg-accent'
                    : 'bg-light-outline dark:bg-dark-outline'
                }`}
              />
            ))}
          </span>
        </div>
      </div>

      {/* Bottom Swap Slot: Category at rest -> Short description on hover/focus/pin */}
      <div className="relative h-11 overflow-hidden">
        <div
          className={`skill-card-category absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            isPinned
              ? 'opacity-0 -translate-y-1.5 pointer-events-none'
              : 'opacity-100 translate-y-0 group-hover:opacity-0 group-hover:-translate-y-1.5 group-focus-visible:opacity-0 group-focus-visible:-translate-y-1.5'
          }`}
        >
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
            {skill.category}
          </span>
        </div>

        <p
          className={`skill-card-description absolute inset-x-0 bottom-0 font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant leading-snug line-clamp-2 transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
            isPinned
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0'
          }`}
        >
          {skill.description}
        </p>
      </div>
      </button>
    </div>
  );
}

export function TechOrbitShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredSkillOrbitIndex, setHoveredSkillOrbitIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');
  const [pinnedSkillId, setPinnedSkillId] = useState<string | null>(null);
  const [radius, setRadius] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 124 : 196
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const displayIndex = hoveredSkillOrbitIndex ?? activeIndex;
  const displayIndexRef = useRef(displayIndex);
  const isPausedRef = useRef(false);
  const radiusRef = useRef(radius);

  useEffect(() => {
    displayIndexRef.current = displayIndex;
  }, [displayIndex]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(media.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // Pause orbital animation loop and auto-advance interval when section is off screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsOnScreen(entry.isIntersecting);
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateRadius = () => {
      const next = window.innerWidth < 640 ? 124 : 196;
      radiusRef.current = next;
      setRadius(next);
    };
    updateRadius();
    window.addEventListener('resize', updateRadius);
    return () => window.removeEventListener('resize', updateRadius);
  }, []);

  // Advance spotlight technology every 3.5 seconds while on screen unless paused, hovered, or reduced-motion
  useEffect(() => {
    if (isPaused || hoveredSkillOrbitIndex !== null || !isOnScreen || prefersReducedMotion) {
      return;
    }
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TECH_ORBIT_ITEMS.length);
    }, 3500);
    return () => window.clearInterval(interval);
  }, [isPaused, hoveredSkillOrbitIndex, isOnScreen, prefersReducedMotion]);

  // Smooth orbital rotation + center-to-ring glide; remaining (N - 1) icons stay evenly spaced with no empty gap
  const ringSlotsRef = useRef<number[]>(
    TECH_ORBIT_ITEMS.map((_, idx) => (idx === 0 ? 0 : idx - 1))
  );
  const prevActiveRef = useRef<number>(displayIndex);
  const blendsRef = useRef<number[]>(
    TECH_ORBIT_ITEMS.map((_, idx) => (idx === displayIndex ? 1 : 0))
  );
  // Start at -90deg so slot 0 sits at 12 o'clock and the ring is mirror-symmetric
  const orbitDegRef = useRef<number>(-90);
  const currentAnglesRef = useRef<number[]>(
    TECH_ORBIT_ITEMS.map((_, idx) => {
      const slot = idx === 0 ? 0 : idx - 1;
      return (slot / Math.max(1, TECH_ORBIT_ITEMS.length - 1)) * 360;
    })
  );

  useEffect(() => {
    const count = TECH_ORBIT_ITEMS.length;
    const ringCount = Math.max(1, count - 1);
    const blends = blendsRef.current;

    let lastTime = performance.now();
    let rafId = 0;

    const positionItems = (dt: number) => {
      if (!isPausedRef.current && !prefersReducedMotion) {
        orbitDegRef.current = (orbitDegRef.current + dt * 18) % 360;
      }

      const currentRadius = radiusRef.current;
      const currentActive = displayIndexRef.current;
      const centerScale = currentRadius < 150 ? 1.55 : 1.68;

      if (currentActive !== prevActiveRef.current) {
        const prevActive = prevActiveRef.current;
        const targetSlot = ringSlotsRef.current[currentActive];
        ringSlotsRef.current[prevActive] = targetSlot;
        // If emerging from center, align angle immediately so it travels straight along the vacated radial spoke
        if (blends[prevActive] > 0.5) {
          currentAnglesRef.current[prevActive] = (targetSlot / ringCount) * 360;
        }
        prevActiveRef.current = currentActive;
      }

      for (let i = 0; i < count; i++) {
        const el = itemRefs.current[i];
        if (!el) continue;

        const targetBlend = i === currentActive ? 1 : 0;
        if (prefersReducedMotion) {
          blends[i] = targetBlend;
        } else {
          blends[i] += (targetBlend - blends[i]) * Math.min(1, dt * 11);
        }

        const targetBaseAngle = (ringSlotsRef.current[i] / ringCount) * 360;
        if (prefersReducedMotion) {
          currentAnglesRef.current[i] = targetBaseAngle;
        } else {
          const diff = ((targetBaseAngle - currentAnglesRef.current[i] + 540) % 360) - 180;
          currentAnglesRef.current[i] =
            (currentAnglesRef.current[i] + diff * Math.min(1, dt * 12) + 360) % 360;
        }

        const b = blends[i];
        const angleRad = ((currentAnglesRef.current[i] + orbitDegRef.current) * Math.PI) / 180;
        const ringX = Math.cos(angleRad) * currentRadius;
        const ringY = Math.sin(angleRad) * currentRadius;

        const x = ringX * (1 - b);
        const y = ringY * (1 - b);
        const scale = 1 + b * (centerScale - 1);

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.zIndex = i === currentActive ? '30' : String(10 + Math.round(b * 15));
      }
    };

    positionItems(0.016);

    if (!isOnScreen) {
      return;
    }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      positionItems(dt);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOnScreen, prefersReducedMotion]);

  const allSkills: DirectorySkill[] = useMemo(() => {
    const orbital: DirectorySkill[] = TECH_ORBIT_ITEMS.map((item, idx) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      proficiency: item.proficiency,
      group: item.group,
      description: item.description,
      orbitIndex: idx,
    }));

    const foundations: DirectorySkill[] = CORE_FOUNDATION_SKILLS.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category,
      proficiency: item.proficiency,
      group: item.group,
      description: item.description,
      orbitIndex: null,
      monogram: item.monogram,
    }));

    return [...orbital, ...foundations];
  }, []);

  const filteredSkills = useMemo(() => {
    if (activeFilter === 'all') return allSkills;
    return allSkills.filter((skill) => skill.group === activeFilter);
  }, [activeFilter, allSkills]);

  const activeItem = TECH_ORBIT_ITEMS[displayIndex];
  const activeBars = getProficiencyBars(activeItem.proficiency);
  const pauseGyroRings = isPaused || !isOnScreen || prefersReducedMotion;
  const stageTilt = useTilt3D<HTMLDivElement>({ maxTilt: 5.5, liftPx: 0 });
  const skillsGridReveal = useRevealInView<HTMLDivElement>();

  return (
    <div ref={containerRef} className="flex flex-col gap-14 md:gap-16">
      {/* Top Row: Spotlight Inspector + 3D Gyroscopic Orbital Stage */}
      <div
        ref={stageTilt.ref}
        {...stageTilt.tiltHandlers}
        className="scene-3d grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      >
        {/* Left Open-Canvas Web Readout (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-5 border-b border-light-outline dark:border-dark-outline pb-7">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-mono-sm text-accent-strong dark:text-accent">
                {activeItem.category} · {activeItem.proficiency}
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {String(displayIndex + 1).padStart(2, '0')} / {TECH_ORBIT_ITEMS.length}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-md bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline flex items-center justify-center text-light-on-surface dark:text-dark-on-surface shrink-0">
                <TechLogo id={activeItem.id} className="w-9 h-9" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-headline-md md:text-headline-lg text-light-on-surface dark:text-dark-on-surface truncate">
                  {activeItem.name}
                </h3>
                <div
                  className="flex items-center gap-1.5 mt-1"
                  aria-label={`Proficiency: ${activeItem.proficiency}`}
                >
                  {[1, 2, 3].map((step) => (
                    <span
                      key={step}
                      className={`h-1 w-5 rounded-xs transition-colors duration-200 ${
                        step <= activeBars
                          ? 'bg-accent-strong dark:bg-accent'
                          : 'bg-light-outline dark:bg-dark-outline'
                      }`}
                    />
                  ))}
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant ml-1">
                    {activeItem.proficiency}
                  </span>
                </div>
              </div>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant min-h-[48px] leading-relaxed">
              {activeItem.description}
            </p>

            <div className="flex items-center justify-between gap-3 pt-1">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface font-mono text-mono-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{isPaused ? 'Resume Orbit' : 'Pause Orbit'}</span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label="Previous technology"
                  onClick={() =>
                    setActiveIndex(
                      (prev) => (prev - 1 + TECH_ORBIT_ITEMS.length) % TECH_ORBIT_ITEMS.length
                    )
                  }
                  className="w-9 h-9 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface inline-flex items-center justify-center hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next technology"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % TECH_ORBIT_ITEMS.length)}
                  className="w-9 h-9 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface inline-flex items-center justify-center hover:border-light-on-surface dark:hover:border-dark-on-surface transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Hover any skill in the Skill Index below to move it to the center and inspect its
            details.
          </p>
        </div>

        {/* Right 3D Circular Orbital Rotation Stage (7 cols) — mouse pointer ignored */}
        <div
          aria-hidden="true"
          className="relative scene-3d lg:col-span-7 flex flex-col items-center justify-center pointer-events-none select-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[490px] sm:h-[490px] rounded-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.16),rgba(230,185,77,0.06)_50%,transparent_74%)] dark:bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.22),rgba(230,185,77,0.08)_50%,transparent_74%)] blur-2xl"
          />
          <div className="card-3d relative w-[310px] h-[310px] sm:w-[480px] sm:h-[480px] flex items-center justify-center rounded-full bg-light-surface/75 dark:bg-dark-surface/65 border border-emerald-strong/20 dark:border-emerald-glow/25 shadow-[0_0_48px_-16px_rgba(16,185,129,0.24)] dark:shadow-[0_0_54px_-16px_rgba(16,185,129,0.3)] pointer-events-none">
            {/* 3D Gyroscopic Precession Rings */}
            <div
              aria-hidden="true"
              className={`orbit-ring-3d-a ${pauseGyroRings ? 'orbit-ring-paused' : ''} absolute w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] rounded-full border border-emerald-strong/30 dark:border-emerald-glow/35 pointer-events-none`}
            />
            <div
              aria-hidden="true"
              className={`orbit-ring-3d-b ${pauseGyroRings ? 'orbit-ring-paused' : ''} absolute w-[230px] h-[230px] sm:w-[372px] sm:h-[372px] rounded-full border border-dashed border-gold-strong/30 dark:border-gold/35 pointer-events-none`}
            />

            {/* Concentric Orbital Guide Rings */}
            <div
              className="absolute rounded-full border border-dashed border-light-outline dark:border-dark-outline pointer-events-none"
              style={{
                width: `${radius * 2}px`,
                height: `${radius * 2}px`,
              }}
              aria-hidden="true"
            />
            <div
              className="absolute w-[116px] h-[116px] sm:w-[152px] sm:h-[152px] rounded-full border border-light-outline dark:border-dark-outline bg-light-surface-container-low/80 dark:bg-dark-surface-container/80 pointer-events-none"
              aria-hidden="true"
            />

            {/* Center Label Cleanly Spaced Below Inner Spotlight Ring with 3D Levitation */}
            <div className="float-3d-gentle absolute left-1/2 -translate-x-1/2 top-[calc(50%+66px)] sm:top-[calc(50%+90px)] z-20 pointer-events-none text-center">
              <span className="inline-block px-2.5 py-0.5 rounded-sm bg-accent text-on-accent font-mono text-mono-sm font-semibold shadow-sm whitespace-nowrap">
                {activeItem.name}
              </span>
            </div>

            {/* Orbiting & Center-Spotlight Technology Image Tiles */}
            {TECH_ORBIT_ITEMS.map((tech, index) => {
              const isActive = index === displayIndex;
              return (
                <div
                  key={tech.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  aria-label={tech.name}
                  className={`absolute left-1/2 top-1/2 w-12 h-12 sm:w-14 sm:h-14 rounded-md flex items-center justify-center pointer-events-none transition-colors duration-150 ${
                    isActive
                      ? 'bg-light-surface dark:bg-dark-surface-container-high border-[1.5px] border-gold-strong dark:border-gold ring-4 ring-gold-soft/45 dark:ring-gold/20 shadow-[0_18px_36px_-10px_rgba(16,185,129,0.35),0_10px_20px_-8px_rgba(230,185,77,0.3)] text-light-on-surface dark:text-dark-on-surface'
                      : 'bg-light-surface dark:bg-dark-surface border border-light-outline dark:border-dark-outline shadow-xs text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  <TechLogo id={tech.id} className="w-7 h-7 sm:w-8 sm:h-8" />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom: Refined Hover-Active Skill Matrix */}
      <div className="flex flex-col gap-6 pt-10 border-t border-light-outline dark:border-dark-outline">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h3 className="font-headline text-title-lg text-light-on-surface dark:text-dark-on-surface">
              Skill Index
            </h3>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {filteredSkills.length} technologies
            </span>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter skills by domain"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  aria-pressed={selected}
                  className={`min-h-[36px] px-3 py-1.5 rounded-sm font-mono text-mono-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-strong ${
                    selected
                      ? 'bg-light-on-surface dark:bg-dark-on-surface text-light-surface dark:text-dark-surface'
                      : 'bg-light-surface dark:bg-dark-surface text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline dark:border-dark-outline hover:text-light-on-surface dark:hover:text-dark-on-surface hover:border-light-on-surface dark:hover:border-dark-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Hover-Active 3D Skill Grid */}
        <div
          ref={skillsGridReveal.ref}
          className="scene-3d grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-light-outline dark:border-dark-outline"
        >
          {filteredSkills.map((skill, idx) => (
            <SkillIndexCard
              key={skill.id}
              skill={skill}
              isPinned={pinnedSkillId === skill.id}
              isRevealed={skillsGridReveal.isRevealed}
              delayClass={getStaggerDelayClass(idx, 8)}
              onSelect={() => {
                setPinnedSkillId((prev) => (prev === skill.id ? null : skill.id));
                if (skill.orbitIndex !== null) {
                  setActiveIndex(skill.orbitIndex);
                }
              }}
              onHoverStart={() => {
                if (skill.orbitIndex !== null) {
                  setHoveredSkillOrbitIndex(skill.orbitIndex);
                }
              }}
              onHoverEnd={() => {
                if (skill.orbitIndex !== null) {
                  setHoveredSkillOrbitIndex(null);
                }
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
