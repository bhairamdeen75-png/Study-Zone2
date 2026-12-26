import { useEffect, useRef, useState } from 'react';
import { BRAND_ASSETS, assetUrl } from '../data/brand';

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
}

/**
 * Shared button/link with subtle desktop magnetic hover and mobile press ripple.
 */
export function MagneticButton({
  children,
  className = '',
  onClick,
  type = 'button',
  ariaLabel,
  href,
  target,
  rel,
  disabled,
}: MagneticButtonProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(1);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * 5, y: ny * 4 });
  };

  const handlePointerLeave = () => setOffset({ x: 0, y: 0 });

  const spawnRipple = (e: React.PointerEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const id = nextId.current++;
    setRipples((prev) => [
      ...prev.slice(-2),
      { id, x: e.clientX - rect.left - size / 2, y: e.clientY - rect.top - size / 2, size },
    ]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 540);
  };

  const sharedStyle = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
  };

  const content = (
    <>
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="tap-ripple-ring"
          style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
        />
      ))}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={spawnRipple}
        style={sharedStyle}
        className={`relative overflow-hidden transition-transform duration-150 ease-out active:scale-[0.98] ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={spawnRipple}
      style={sharedStyle}
      className={`relative overflow-hidden transition-transform duration-150 ease-out active:scale-[0.98] ${className}`}
    >
      {content}
    </button>
  );
}

/**
 * Lightweight 3D tilt wrapper for feature cards and founder spotlights.
 */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 6,
  disabled = false,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  disabled?: boolean;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * maxTilt * 2, y: nx * maxTilt * 2 });
  };

  return (
    <div
      className={`perspective-1200 ${className}`}
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div
        className="h-full w-full transition-transform duration-200 ease-out preserve-3d"
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Animated counter strictly reserved for verified product facts
 * (8 modules, 7 Guru modes, Class 10 & 12 UP Board).
 */
export function AnimatedCounter({
  value,
  suffix = '',
  prefix = '',
  className = '',
  disableAnimation = false,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  className?: string;
  disableAnimation?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState<number>(() => {
    if (disableAnimation || typeof window === 'undefined') return value;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? value : 0;
  });

  useEffect(() => {
    if (
      disableAnimation ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      setDisplay(value);
      return;
    }

    const node = ref.current;
    if (!node) return;

    let started = false;
    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (started || !entries[0]?.isIntersecting) return;
        started = true;
        observer.disconnect();
        const start = performance.now();
        const duration = 700;
        const step = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(eased * value));
          if (progress < 1) rafId = requestAnimationFrame(step);
        };
        rafId = requestAnimationFrame(step);
      },
      { threshold: 0.2 }
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [value, disableAnimation]);

  return (
    <span ref={ref} className={`font-mono tabular-nums ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/**
 * Brief cinematic intro loader (auto-completes in max 2s, instantly skippable,
 * skipped completely on ?autostart=1 or reduced motion).
 */
export function CinematicLoader({
  onDone,
}: {
  onDone: () => void;
}) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setLeaving(true), 1650);
    const t2 = window.setTimeout(() => onDone(), 1980);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onDone]);

  const skip = () => {
    setLeaving(true);
    window.setTimeout(() => onDone(), 180);
  };

  return (
    <div
      role="status"
      aria-label="Loading TEAMVB Digital Universe"
      className={`fixed inset-0 z-[70] bg-[#040712] flex flex-col items-center justify-center px-6 transition-opacity duration-300 ${
        leaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center max-w-sm">
        <div className="relative w-20 h-20 rounded-2xl p-1 border border-cyan-400/40 bg-[#080e24] shadow-[0_0_48px_rgba(6,182,212,0.28)]">
          <img
            src={assetUrl(BRAND_ASSETS.teamvbLogo)}
            alt="TEAMVB"
            className="w-full h-full rounded-xl object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-white">
          TEAMVB <span className="text-cyan-300">×</span> Study Zone
        </h2>
        <p className="mt-1.5 text-xs text-slate-400">
          India ka Trusted Study Companion
        </p>

        <div className="mt-6 w-52 h-1 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-500 animate-loader-sweep" />
        </div>

        <button
          type="button"
          onClick={skip}
          className="mt-6 px-4 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      </div>
    </div>
  );
}
