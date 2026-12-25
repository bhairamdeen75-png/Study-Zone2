import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BRAND_ASSETS, assetUrl } from '../data/brand';
import {
  SceneControlState,
  attachRoomEnvironment,
  createFramePacer,
  createRoundedRectShape,
  createSceneOrbitControls,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  isWebGLAvailable,
  loadSafeTexture,
} from '../utils/webgl';

type PreviewScreenKey = 'books-store' | 'up-board-hub' | 'focus-timer' | 'study-planner';

interface StudyZonePhonesCanvasProps {
  activeScreen: PreviewScreenKey;
  force2D?: boolean;
  controlsState?: SceneControlState;
}

const DEFAULT_PHONE_CAM = new THREE.Vector3(0, 0.2, 6.2);
const DEFAULT_PHONE_TARGET = new THREE.Vector3(0, 0, 0);

const SCREEN_CONTENT: Record<
  PreviewScreenKey,
  { title: string; badge: string; accent: string; rows: Array<[string, string]> }
> = {
  'books-store': {
    title: 'Books Store',
    badge: 'Structure Preview',
    accent: '#06b6d4',
    rows: [
      ['Search Catalog', 'Books, Modules & Test Series'],
      ['Book Details', 'Descriptions & available ratings'],
      ['Built-in PDF Reader', 'Page navigation, zoom & resume'],
      ['My Downloads', 'Saved offline access in-app'],
    ],
  },
  'up-board-hub': {
    title: 'UP Board Hub',
    badge: 'Structure Preview',
    accent: '#8b5cf6',
    rows: [
      ['Class 10 & Class 12', 'Subject-wise board folders'],
      ['Exam Time Table', 'Key schedule checkpoints'],
      ['Model & Unsolved Papers', 'Practice real exam patterns'],
      ['Point-Based Unlock', 'Transparent balance inside app'],
    ],
  },
  'focus-timer': {
    title: 'Focus Timer',
    badge: 'Structure Preview',
    accent: '#22d3ee',
    rows: [
      ['25:00 Focus Session', 'Distraction-free study block'],
      ['Short & Long Breaks', 'Scheduled mental recovery'],
      ['Study Statistics', 'Completed sessions overview'],
      ['Daily Streaks', 'Consistent study habit tracker'],
    ],
  },
  'study-planner': {
    title: 'Study Planner',
    badge: 'Structure Preview',
    accent: '#d946ef',
    rows: [
      ['Subject-Based Tasks', 'Physics, Maths, Chemistry'],
      ['Recurring Routines', 'Daily revision checklists'],
      ['Reminders', 'Stay on pace before exams'],
      ['Schedule Overview', 'Clear weekly prep plan'],
    ],
  },
};

function drawPreviewScreenCanvas(
  canvas: HTMLCanvasElement,
  screenKey: PreviewScreenKey
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const spec = SCREEN_CONTENT[screenKey];
  const w = canvas.width;
  const h = canvas.height;

  // Deep midnight gradient background
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, '#070b1e');
  bg.addColorStop(1, '#040712');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Accent header strip
  const glow = ctx.createRadialGradient(w * 0.5, 90, 20, w * 0.5, 90, 240);
  glow.addColorStop(0, `${spec.accent}44`);
  glow.addColorStop(1, 'rgba(4,7,18,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, 320);

  // Top bar
  ctx.fillStyle = '#f8fafc';
  ctx.font = '600 22px system-ui, sans-serif';
  ctx.fillText('Study Zone', 34, 62);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 16px system-ui, sans-serif';
  ctx.fillText('PREVIEW', w - 112, 61);

  // Hairline divider
  ctx.fillStyle = 'rgba(255,255,255,0.1)';
  ctx.fillRect(30, 84, w - 60, 2);

  // Badge label
  ctx.fillStyle = spec.accent;
  ctx.font = '600 17px system-ui, sans-serif';
  ctx.fillText(spec.badge.toUpperCase(), 34, 134);

  // Module Heading
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 40px system-ui, sans-serif';
  ctx.fillText(spec.title, 34, 186);

  // Feature rows
  spec.rows.forEach(([title, sub], i) => {
    const y = 236 + i * 116;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.beginPath();
    ctx.roundRect(30, y, w - 60, 96, 18);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = spec.accent;
    ctx.beginPath();
    ctx.arc(58, y + 36, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 22px system-ui, sans-serif';
    ctx.fillText(title, 76, y + 43);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '400 17px system-ui, sans-serif';
    ctx.fillText(sub, 76, y + 73);
  });

  // Footer note
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(30, h - 86, w - 60, 2);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 16px system-ui, sans-serif';
  ctx.fillText('Interface Structure Preview', 34, h - 46);
}

export function StudyZonePhonesCanvas({
  activeScreen,
  force2D = false,
  controlsState,
}: StudyZonePhonesCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const screenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const screenTexRef = useRef<THREE.CanvasTexture | null>(null);
  const controlsRef = useRef<ReturnType<typeof createSceneOrbitControls> | null>(null);
  const resetAnimRef = useRef(false);
  const interactiveRef = useRef(controlsState?.interactive ?? false);
  const autoRotateRef = useRef(controlsState?.autoRotate ?? false);
  const [fallbackActive, setFallbackActive] = useState(force2D);

  interactiveRef.current = controlsState?.interactive ?? false;
  autoRotateRef.current = controlsState?.autoRotate ?? false;

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotateRef.current;
      const isFine = window.matchMedia('(pointer: fine)').matches;
      controlsRef.current.enabled = interactiveRef.current || isFine;
      if (controlsRef.current.domElement) {
        controlsRef.current.domElement.style.touchAction = interactiveRef.current
          ? 'none'
          : 'pan-y';
      }
    }
  }, [controlsState?.interactive, controlsState?.autoRotate]);

  useEffect(() => {
    if ((controlsState?.resetSeq ?? 0) > 0) {
      resetAnimRef.current = true;
    }
  }, [controlsState?.resetSeq]);

  // Dynamically repaint Phone B CanvasTexture whenever activeScreen changes
  useEffect(() => {
    if (screenCanvasRef.current && screenTexRef.current) {
      drawPreviewScreenCanvas(screenCanvasRef.current, activeScreen);
      screenTexRef.current.needsUpdate = true;
    }
  }, [activeScreen]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (force2D || !isWebGLAvailable() || prefersReduced) {
      setFallbackActive(true);
      return;
    }
    setFallbackActive(false);

    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const renderer = createStudioRenderer(container, isSoftwareGl, true);
    const scene = new THREE.Scene();
    const envTarget = attachRoomEnvironment(scene, renderer);

    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      40
    );
    camera.position.copy(DEFAULT_PHONE_CAM);

    const controls = createSceneOrbitControls(camera, renderer.domElement, {
      target: [DEFAULT_PHONE_TARGET.x, DEFAULT_PHONE_TARGET.y, DEFAULT_PHONE_TARGET.z],
      minDistance: 3.4,
      maxDistance: 12,
      autoRotateSpeed: 0.9,
    });
    const isFine = window.matchMedia('(pointer: fine)').matches;
    controls.enabled = interactiveRef.current || isFine;
    controls.autoRotate = autoRotateRef.current;
    renderer.domElement.style.touchAction = interactiveRef.current ? 'none' : 'pan-y';
    controls.addEventListener('start', () => {
      resetAnimRef.current = false;
    });
    controlsRef.current = controls;

    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.8));
    const key = new THREE.DirectionalLight(0xfff1dc, 1.85);
    key.position.set(4, 5, 5);
    scene.add(key);
    const cyan = new THREE.PointLight(0x06b6d4, 15, 16);
    cyan.position.set(-4, 1.5, 2.5);
    scene.add(cyan);
    const violet = new THREE.PointLight(0x8b5cf6, 15, 16);
    violet.position.set(4, 1.0, 2.5);
    scene.add(violet);

    const titaniumMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.65,
    });
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.96,
      roughness: 0.14,
    });

    const buildPhone = (screenTex: THREE.Texture, glowHex: number) => {
      const group = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.ExtrudeGeometry(createRoundedRectShape(1.56, 3.24, 0.24), {
          depth: 0.11,
          bevelEnabled: true,
          bevelThickness: 0.03,
          bevelSize: 0.025,
          bevelSegments: 2,
        }),
        titaniumMat
      );
      body.position.z = -0.055;
      group.add(body);

      const trim = new THREE.Mesh(
        new THREE.ExtrudeGeometry(createRoundedRectShape(1.6, 3.28, 0.25), {
          depth: 0.025,
          bevelEnabled: false,
        }),
        chromeMat
      );
      trim.position.z = 0.03;
      group.add(trim);

      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(1.38, 3.0),
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: screenTex,
          emissive: 0xffffff,
          emissiveMap: screenTex,
          emissiveIntensity: 0.28,
          roughness: 0.16,
          metalness: 0.05,
        })
      );
      screen.position.z = 0.095;
      group.add(screen);

      // Soft side button accents
      const btn = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.34, 0.04), chromeMat);
      btn.position.set(0.82, 0.45, 0);
      group.add(btn);

      // Subtle glowing halo ring behind each phone
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(1.25, 0.016, 10, 56),
        new THREE.MeshStandardMaterial({
          color: glowHex,
          emissive: glowHex,
          emissiveIntensity: 0.85,
          transparent: true,
          opacity: 0.5,
        })
      );
      halo.position.z = -0.35;
      group.add(halo);

      return group;
    };

    // Phone A: Real uploaded Study Zone Home Dashboard screenshot
    const realTex = loadSafeTexture(assetUrl(BRAND_ASSETS.studyZoneScreenshot), renderer);
    const phoneA = buildPhone(realTex, 0x06b6d4);
    phoneA.position.set(-1.3, 0, 0.15);
    phoneA.rotation.y = 0.28;
    scene.add(phoneA);

    // Phone B: Dynamic CanvasTexture showing active module structure preview
    const previewCanvas = document.createElement('canvas');
    previewCanvas.width = 420;
    previewCanvas.height = 880;
    drawPreviewScreenCanvas(previewCanvas, activeScreen);
    const previewTex = new THREE.CanvasTexture(previewCanvas);
    previewTex.colorSpace = THREE.SRGBColorSpace;
    previewTex.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
    screenCanvasRef.current = previewCanvas;
    screenTexRef.current = previewTex;

    const phoneB = buildPhone(previewTex, 0x8b5cf6);
    phoneB.position.set(1.32, 0.08, -0.15);
    phoneB.rotation.y = -0.28;
    scene.add(phoneB);

    // Subtle pointer parallax
    let px = 0;
    let py = 0;
    const onPointer = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      px = THREE.MathUtils.clamp(((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1, -1, 1);
      py = THREE.MathUtils.clamp(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1, -1, 1);
    };

    const onResize = () => {
      if (!container) return;
      camera.aspect = Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(Math.max(container.clientWidth, 1), Math.max(container.clientHeight, 1));
    };

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);
    container.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const pacer = createFramePacer(renderer, isSoftwareGl);
    let lastTime = performance.now();
    let elapsed = 0;
    let stopped = false;

    const tick = () => {
      if (stopped) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (isVisible && !document.hidden) {
        elapsed += dt;
        if (resetAnimRef.current) {
          camera.position.lerp(DEFAULT_PHONE_CAM, 1 - Math.exp(-6 * dt));
          controls.target.lerp(DEFAULT_PHONE_TARGET, 1 - Math.exp(-6 * dt));
          if (camera.position.distanceTo(DEFAULT_PHONE_CAM) < 0.03) {
            camera.position.copy(DEFAULT_PHONE_CAM);
            controls.target.copy(DEFAULT_PHONE_TARGET);
            resetAnimRef.current = false;
          }
        }
        // Gentle independent floating bob while OrbitControls handles full camera interaction
        phoneA.position.y = Math.sin(elapsed * 0.95) * 0.1;
        phoneB.position.y = Math.cos(elapsed * 0.85 + 0.6) * 0.11;
        controls.update();
        renderer.render(scene, camera);
      }

      pacer.scheduleNext(tick);
    };

    renderer.render(scene, camera);
    pacer.scheduleNext(tick);

    return () => {
      stopped = true;
      controlsRef.current = null;
      controls.dispose();
      screenCanvasRef.current = null;
      screenTexRef.current = null;
      pacer.dispose();
      observer.disconnect();
      container.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      disposeSceneResources(scene, renderer, envTarget);
    };
  }, [force2D]);

  if (fallbackActive) {
    const spec = SCREEN_CONTENT[activeScreen];
    return (
      <div className="w-full h-full flex items-center justify-center gap-6 p-6">
        <img
          src={assetUrl(BRAND_ASSETS.studyZoneScreenshot)}
          alt="Study Zone home screenshot"
          className="h-80 w-auto rounded-2xl border border-cyan-400/35 shadow-xl object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="hidden sm:flex flex-col justify-center w-48 h-80 rounded-2xl border border-violet-400/35 bg-[#090e22] p-4">
          <p className="text-[11px] font-medium text-violet-300">{spec.badge}</p>
          <h3 className="text-lg font-semibold text-white mt-1">{spec.title}</h3>
          <ul className="mt-4 space-y-2 text-xs text-slate-300">
            {spec.rows.map(([r]) => (
              <li key={r}>· {r}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="studyzone-dual-phones-3d"
      className="w-full h-full"
      aria-label="Dual floating 3D Study Zone smartphones"
    />
  );
}
