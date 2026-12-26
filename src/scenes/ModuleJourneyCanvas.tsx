import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  SceneControlState,
  attachRoomEnvironment,
  createFramePacer,
  createSceneOrbitControls,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  isWebGLAvailable,
} from '../utils/webgl';

interface ModuleJourneyCanvasProps {
  activeModuleId: string;
  force2D?: boolean;
  controlsState?: SceneControlState;
}

const DEFAULT_CAM = new THREE.Vector3(0, 1.55, 5.4);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.1, 0);

const MODULE_ACCENTS: Record<string, number> = {
  'home-dashboard': 0x06b6d4,
  'learning-resources': 0x3b82f6,
  'books-store': 0x22d3ee,
  'up-board-hub': 0x8b5cf6,
  'live-chat': 0x60a5fa,
  'focus-timer': 0x06b6d4,
  'study-planner': 0xa855f7,
  settings: 0xd946ef,
};

function buildModuleProp(moduleId: string, accent: number): THREE.Group {
  const prop = new THREE.Group();
  const metal = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    metalness: 0.85,
    roughness: 0.25,
    clearcoat: 0.4,
  });
  const glow = new THREE.MeshStandardMaterial({
    color: accent,
    emissive: accent,
    emissiveIntensity: 0.85,
    roughness: 0.22,
    metalness: 0.45,
  });
  const soft = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.55,
    metalness: 0.15,
  });

  switch (moduleId) {
    case 'home-dashboard': {
      // Layered holographic dashboard panels
      const mainPanel = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.25, 0.08), metal);
      mainPanel.position.y = 0.78;
      prop.add(mainPanel);
      const header = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.22, 0.05), glow);
      header.position.set(0, 1.12, 0.07);
      prop.add(header);
      for (let i = 0; i < 3; i++) {
        const tile = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.52, 0.05), soft);
        tile.position.set((i - 1) * 0.55, 0.62, 0.08);
        prop.add(tile);
      }
      break;
    }
    case 'learning-resources': {
      // Stacked PDF sheets + glowing bookmark spine
      for (let i = 0; i < 5; i++) {
        const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.11, 1.85), i === 4 ? glow : soft);
        sheet.position.set((i - 2) * 0.06, 0.2 + i * 0.16, (i - 2) * 0.03);
        sheet.rotation.y = (i - 2) * 0.08;
        prop.add(sheet);
      }
      break;
    }
    case 'books-store': {
      // Miniature bookshelf with 5 upright books
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.9), metal);
      shelf.position.y = 0.18;
      prop.add(shelf);
      const colors = [0x06b6d4, 0x3b82f6, 0x8b5cf6, 0xd946ef, 0x22d3ee];
      colors.forEach((c, i) => {
        const h = 1.0 + (i % 3) * 0.18;
        const bk = new THREE.Mesh(
          new THREE.BoxGeometry(0.26, h, 0.65),
          new THREE.MeshStandardMaterial({
            color: c,
            emissive: c,
            emissiveIntensity: 0.25,
            roughness: 0.4,
            metalness: 0.2,
          })
        );
        bk.position.set((i - 2) * 0.34, 0.24 + h / 2, 0);
        prop.add(bk);
      });
      break;
    }
    case 'up-board-hub': {
      // Stylized exam desk + open paper + glowing pen
      const top = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.12, 1.25), metal);
      top.position.y = 0.72;
      prop.add(top);
      const legGeo = new THREE.BoxGeometry(0.1, 0.66, 0.1);
      [
        [-0.82, -0.46],
        [0.82, -0.46],
        [-0.82, 0.46],
        [0.82, 0.46],
      ].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(legGeo, metal);
        leg.position.set(lx, 0.36, lz);
        prop.add(leg);
      });
      const paper = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.04, 0.72), soft);
      paper.position.set(-0.2, 0.81, 0);
      paper.rotation.y = 0.12;
      prop.add(paper);
      const trophy = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.56, 6), glow);
      trophy.position.set(0.62, 1.06, -0.1);
      prop.add(trophy);
      break;
    }
    case 'live-chat': {
      // Floating layered chat bubbles
      const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.56, 0.22), glow);
      b1.position.set(-0.35, 0.95, 0.15);
      prop.add(b1);
      const b2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 0.22), soft);
      b2.position.set(0.42, 0.42, -0.1);
      prop.add(b2);
      const tail1 = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.26, 4), glow);
      tail1.position.set(-0.78, 0.6, 0.15);
      tail1.rotation.z = Math.PI;
      prop.add(tail1);
      break;
    }
    case 'focus-timer': {
      // Glowing Pomodoro torus ring + inner dial ticks
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.12, 16, 48), glow);
      ring.position.y = 0.95;
      prop.add(ring);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.12, 28), metal);
      core.rotation.x = Math.PI / 2;
      core.position.y = 0.95;
      prop.add(core);
      const hand = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.46, 0.08), soft);
      hand.position.set(0, 1.12, 0.09);
      prop.add(hand);
      break;
    }
    case 'study-planner': {
      // Calendar block grid
      const board = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.35, 0.1), metal);
      board.position.y = 0.85;
      prop.add(board);
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 3; c++) {
          const done = (r + c) % 2 === 0;
          const block = new THREE.Mesh(
            new THREE.BoxGeometry(0.42, 0.36, 0.12),
            done ? glow : soft
          );
          block.position.set((c - 1) * 0.54, 1.05 - r * 0.48, 0.09);
          prop.add(block);
        }
      }
      break;
    }
    case 'settings':
    default: {
      // Dual interlocking geometric gears
      const gearA = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.13, 8, 12), glow);
      gearA.position.set(-0.35, 0.92, 0);
      prop.add(gearA);
      const gearB = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.11, 8, 10), soft);
      gearB.position.set(0.48, 0.62, 0.12);
      prop.add(gearB);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.22, 16), metal);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(-0.35, 0.92, 0);
      prop.add(hub);
      break;
    }
  }
  return prop;
}

/**
 * Scene E: Floating 3D island spotlighting the selected Study Zone module
 * (dashboard panels, PDF stack, bookshelf, exam desk, chat bubbles, timer ring,
 * calendar blocks, or settings gears).
 */
export function ModuleJourneyCanvas({
  activeModuleId,
  force2D = false,
  controlsState,
}: ModuleJourneyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIdRef = useRef(activeModuleId);
  const controlsRef = useRef<ReturnType<typeof createSceneOrbitControls> | null>(null);
  const resetAnimRef = useRef(false);
  const interactiveRef = useRef(controlsState?.interactive ?? false);
  const autoRotateRef = useRef(controlsState?.autoRotate ?? true);
  const [fallbackActive, setFallbackActive] = useState(force2D);

  activeIdRef.current = activeModuleId;
  interactiveRef.current = controlsState?.interactive ?? false;
  autoRotateRef.current = controlsState?.autoRotate ?? true;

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
    if ((controlsState?.resetSeq ?? 0) > 0) resetAnimRef.current = true;
  }, [controlsState?.resetSeq]);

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
      40,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      40
    );
    camera.position.copy(DEFAULT_CAM);

    const controls = createSceneOrbitControls(camera, renderer.domElement, {
      target: [DEFAULT_TARGET.x, DEFAULT_TARGET.y, DEFAULT_TARGET.z],
      minDistance: 3.4,
      maxDistance: 10,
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

    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x090d1f, 0.85));
    const key = new THREE.DirectionalLight(0xfff1dc, 1.85);
    key.position.set(4, 6, 4);
    scene.add(key);
    const rim = new THREE.PointLight(0x06b6d4, 15, 16);
    rim.position.set(-3, 2, 2);
    scene.add(rim);

    // Floating octagonal island pedestal
    const islandGroup = new THREE.Group();
    scene.add(islandGroup);

    const deck = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.45, 0.34, 8),
      new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        metalness: 0.78,
        roughness: 0.3,
        clearcoat: 0.4,
      })
    );
    deck.position.y = -0.18;
    islandGroup.add(deck);

    const islandRingMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.9,
      roughness: 0.25,
    });
    const islandRing = new THREE.Mesh(new THREE.TorusGeometry(1.88, 0.032, 10, 48), islandRingMat);
    islandRing.rotation.x = Math.PI / 2;
    islandRing.position.y = -0.02;
    islandGroup.add(islandRing);

    const underRock = new THREE.Mesh(
      new THREE.ConeGeometry(1.38, 1.05, 8),
      new THREE.MeshStandardMaterial({ color: 0x090f24, roughness: 0.82, metalness: 0.25 })
    );
    underRock.rotation.x = Math.PI;
    underRock.position.y = -0.88;
    islandGroup.add(underRock);

    // Pre-build all 8 miniature props and toggle visibility smoothly (zero GC churn)
    const propMap = new Map<string, THREE.Group>();
    for (const [id, hex] of Object.entries(MODULE_ACCENTS)) {
      const prop = buildModuleProp(id, hex);
      prop.visible = id === activeIdRef.current;
      islandGroup.add(prop);
      propMap.set(id, prop);
    }

    const accentColor = new THREE.Color(MODULE_ACCENTS[activeIdRef.current] ?? 0x06b6d4);

    const onResize = () => {
      if (!container) return;
      camera.aspect = Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(Math.max(container.clientWidth, 1), Math.max(container.clientHeight, 1));
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);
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
        const currentId = activeIdRef.current;
        accentColor.setHex(MODULE_ACCENTS[currentId] ?? 0x06b6d4);
        islandRingMat.emissive.lerp(accentColor, 1 - Math.exp(-5 * dt));
        islandRingMat.color.lerp(accentColor, 1 - Math.exp(-5 * dt));
        rim.color.lerp(accentColor, 1 - Math.exp(-5 * dt));

        islandGroup.position.y = Math.sin(elapsed * 1.1) * 0.09;
        for (const [id, prop] of propMap.entries()) {
          const isMatch = id === currentId;
          prop.visible = isMatch || prop.scale.x > 0.04;
          const targetS = isMatch ? 1 : 0.01;
          const nextS = THREE.MathUtils.damp(prop.scale.x, targetS, 7, dt);
          prop.scale.setScalar(nextS);
          if (isMatch) {
            prop.rotation.y += dt * 0.45;
          }
        }

        if (resetAnimRef.current) {
          camera.position.lerp(DEFAULT_CAM, 1 - Math.exp(-6 * dt));
          controls.target.lerp(DEFAULT_TARGET, 1 - Math.exp(-6 * dt));
          if (camera.position.distanceTo(DEFAULT_CAM) < 0.03) {
            camera.position.copy(DEFAULT_CAM);
            controls.target.copy(DEFAULT_TARGET);
            resetAnimRef.current = false;
          }
        }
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
      pacer.dispose();
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeSceneResources(scene, renderer, envTarget);
    };
  }, [force2D]);

  if (fallbackActive) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6 text-center">
        <div className="rounded-2xl border border-cyan-400/30 bg-[#080e24] px-6 py-5">
          <p className="text-xs font-medium text-cyan-300">Module 3D Island</p>
          <p className="mt-1 text-sm text-slate-300 capitalize">
            {activeModuleId.replace(/-/g, ' ')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="module-journey-3d-canvas"
      className="w-full h-full"
      aria-label="Interactive 3D floating island representing the selected Study Zone module"
    />
  );
}
