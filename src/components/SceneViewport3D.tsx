import { useEffect, useRef, useState } from 'react';
import {
  Box,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  X,
} from 'lucide-react';
import type { SceneControlState } from '../utils/webgl';

interface SceneViewport3DProps {
  title: string;
  className?: string;
  defaultAutoRotate?: boolean;
  hint?: string;
  force2D?: boolean;
  children: (controls: SceneControlState) => React.ReactNode;
}

/**
 * Reusable interactive 3D viewport wrapper with real OrbitControls toolbar:
 * Explore in 3D, Auto-Rotate ON/OFF, Reset Camera, Fullscreen / Expanded modal,
 * and mobile scroll safety (`touch-action: pan-y` outside active 3D mode).
 */
export function SceneViewport3D({
  title,
  className = 'h-[380px] sm:h-[440px]',
  defaultAutoRotate = false,
  hint,
  force2D = false,
  children,
}: SceneViewport3DProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [interactive, setInteractive] = useState(false);
  const [autoRotate, setAutoRotate] = useState(defaultAutoRotate);
  const [resetSeq, setResetSeq] = useState(0);
  const [expanded, setExpanded] = useState(false);

  // Sync Escape key to exit interactive/expanded viewer
  useEffect(() => {
    if (!expanded && !interactive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false);
        setInteractive(false);
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded, interactive]);

  // Listen for native fullscreen exit
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setExpanded(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Lock body scroll only when expanded fullscreen overlay is open
  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [expanded]);

  const handleToggleFullscreen = async () => {
    if (expanded) {
      setExpanded(false);
      if (document.fullscreenElement) {
        await document.exitFullscreen().catch(() => {});
      }
      return;
    }
    setInteractive(true);
    setExpanded(true);
    const el = hostRef.current;
    if (el && typeof el.requestFullscreen === 'function') {
      try {
        await el.requestFullscreen();
      } catch {
        // Fallback: CSS fixed expanded overlay stays active on Android WebViews/iOS
      }
    }
  };

  const handleToggleExplore = () => {
    setInteractive((prev) => {
      const next = !prev;
      if (!next && expanded) {
        setExpanded(false);
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
      return next;
    });
  };

  const handleReset = () => {
    setResetSeq((n) => n + 1);
  };

  const isExpandedClasses = expanded
    ? 'fixed inset-0 z-50 rounded-none border-0 bg-[#040712] h-screen w-screen'
    : `relative rounded-2xl border border-white/10 ${className}`;

  const controlsState: SceneControlState = {
    interactive: interactive || expanded,
    autoRotate,
    resetSeq,
  };

  return (
    <div
      ref={hostRef}
      data-testid={`viewport-3d-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
      data-interactive={controlsState.interactive ? 'true' : 'false'}
      data-expanded={expanded ? 'true' : 'false'}
      className={`overflow-hidden ${isExpandedClasses}`}
      onContextMenu={(e) => {
        if (controlsState.interactive) e.preventDefault();
      }}
    >
      {/* 3D Canvas slot */}
      <div className="w-full h-full">{children(controlsState)}</div>

      {/* Floating Control Toolbar */}
      {!force2D && (
        <div
          className="absolute top-3 right-3 z-20 flex flex-wrap items-center justify-end gap-1.5"
          role="toolbar"
          aria-label={`${title} 3D camera controls`}
        >
          <button
            type="button"
            onClick={handleToggleExplore}
            aria-pressed={interactive}
            title={interactive ? 'Exit interactive 3D mode' : 'Enter interactive 3D mode'}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
              interactive
                ? 'bg-cyan-400 text-[#040712] border-cyan-300'
                : 'bg-[#070d20]/92 text-slate-200 border-white/15 hover:border-cyan-400/50 hover:text-white'
            }`}
          >
            {interactive ? (
              <>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Exit 3D</span>
              </>
            ) : (
              <>
                <Box className="w-3.5 h-3.5 text-cyan-300" aria-hidden="true" />
                <span>Explore in 3D</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            aria-pressed={autoRotate}
            aria-label={autoRotate ? 'Turn auto-rotate off' : 'Turn auto-rotate on'}
            title={autoRotate ? 'Auto-Rotate: ON' : 'Auto-Rotate: OFF'}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors cursor-pointer ${
              autoRotate
                ? 'bg-violet-500/35 text-violet-100 border-violet-400/70'
                : 'bg-[#070d20]/92 text-slate-300 border-white/15 hover:border-white/35 hover:text-white'
            }`}
          >
            {autoRotate ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label={`Reset ${title} camera`}
            title="Reset camera"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#070d20]/92 text-slate-300 border border-white/15 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleToggleFullscreen}
            aria-label={expanded ? 'Exit fullscreen' : 'Enter fullscreen'}
            title={expanded ? 'Exit fullscreen' : 'Fullscreen 3D view'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#070d20]/92 text-slate-300 border border-white/15 hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer"
          >
            {expanded ? (
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      )}

      {/* Subtle Bottom Control Hint */}
      {!force2D && (
        <div className="pointer-events-none absolute bottom-2.5 inset-x-3 z-10 flex items-center justify-between gap-2 text-[11px] text-slate-400">
          <span className="truncate bg-[#040712]/78 px-2 py-0.5 rounded">
            {controlsState.interactive
              ? 'Drag: Rotate · Scroll/Pinch: Zoom · Right-drag/2-finger: Pan'
              : hint || 'Tap Explore in 3D for touch rotation & zoom'}
          </span>
        </div>
      )}
    </div>
  );
}
