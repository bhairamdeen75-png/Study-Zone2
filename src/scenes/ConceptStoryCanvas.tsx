import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Lightbulb } from 'lucide-react';
import {
  attachRoomEnvironment,
  createFramePacer,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  isMobileViewport,
  isWebGLAvailable,
} from '../utils/webgl';

interface ConceptStoryCanvasProps {
  /** 0 = scattered pages & formulas, 1 = unified glowing concept bulb */
  clarityProgress?: number;
  force2D?: boolean;
}

function createFormulaCardTexture(symbol: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#091229';
    ctx.fillRect(0, 0, 256, 160);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 240, 144);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 42px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, 128, 76);
    ctx.fillStyle = accent;
    ctx.fillRect(58, 122, 140, 4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Scene B: Scattered notes/pages & formula cards converging around a radiant
 * procedural geometric "concept" bulb ("Ratta nahi, concept clear").
 */
export function ConceptStoryCanvas({
  clarityProgress = 0.72,
  force2D = false,
}: ConceptStoryCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const clarityRef = useRef(clarityProgress);
  const [fallbackActive, setFallbackActive] = useState(force2D);

  clarityRef.current = clarityProgress;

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
    const isMobile = isMobileViewport();
    const renderer = createStudioRenderer(container, isSoftwareGl, true);
    const scene = new THREE.Scene();
    const envTarget = attachRoomEnvironment(scene, renderer);

    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      40
    );
    camera.position.set(0, 0.3, 6.2);

    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.8));
    const key = new THREE.DirectionalLight(0xfff1dc, 1.5);
    key.position.set(4, 5, 5);
    scene.add(key);
    const bulbLight = new THREE.PointLight(0x22d3ee, 18, 16);
    bulbLight.position.set(0, 0.25, 0.6);
    scene.add(bulbLight);

    // Composite geometric "Concept" Lightbulb (6 parts)
    const bulbGroup = new THREE.Group();
    scene.add(bulbGroup);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.42,
      roughness: 0.14,
      metalness: 0.15,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const bulbProfile = [
      new THREE.Vector2(0.0, -0.78),
      new THREE.Vector2(0.36, -0.72),
      new THREE.Vector2(0.46, -0.45),
      new THREE.Vector2(0.76, -0.05),
      new THREE.Vector2(0.95, 0.38),
      new THREE.Vector2(0.84, 0.88),
      new THREE.Vector2(0.44, 1.22),
      new THREE.Vector2(0.0, 1.3),
    ];
    const bulbShell = new THREE.Mesh(new THREE.LatheGeometry(bulbProfile, 28), glassMat);
    bulbShell.renderOrder = 2;
    bulbGroup.add(bulbShell);

    // Glowing inner filament core
    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.25,
      roughness: 0.2,
    });
    const filament = new THREE.Mesh(new THREE.OctahedronGeometry(0.34, 1), filamentMat);
    filament.position.y = 0.34;
    bulbGroup.add(filament);

    // Metallic screw base rings (3 rings)
    const baseMat = new THREE.MeshPhysicalMaterial({
      color: 0x475569,
      metalness: 0.92,
      roughness: 0.24,
      clearcoat: 0.5,
    });
    for (let i = 0; i < 3; i++) {
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.34 - i * 0.03, 0.065, 10, 28),
        baseMat
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.y = -0.82 - i * 0.14;
      bulbGroup.add(collar);
    }

    const haloRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.018, 10, 64),
      new THREE.MeshStandardMaterial({
        color: 0xa78bfa,
        emissive: 0x7c3aed,
        emissiveIntensity: 0.85,
        transparent: true,
        opacity: 0.55,
      })
    );
    haloRing.rotation.x = Math.PI * 0.42;
    bulbGroup.add(haloRing);

    // Scattered formula cards & pages that pull inward into concept orbit
    const formulas = [
      { label: 'E = mc²', color: '#22d3ee' },
      { label: 'a² + b²', color: '#60a5fa' },
      { label: 'F = ma', color: '#a78bfa' },
      { label: 'V = IR', color: '#d946ef' },
      { label: 'H₂O', color: '#38bdf8' },
      { label: 'sin²+cos²', color: '#818cf8' },
    ];
    const cards: Array<{
      mesh: THREE.Mesh;
      scatterPos: THREE.Vector3;
      orbitPos: THREE.Vector3;
      angle: number;
    }> = [];

    formulas.forEach((f, i) => {
      const angle = (i / formulas.length) * Math.PI * 2;
      const tex = createFormulaCardTexture(f.label, f.color);
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.86, 0.54, 0.035),
        new THREE.MeshStandardMaterial({
          map: tex,
          emissive: 0xffffff,
          emissiveMap: tex,
          emissiveIntensity: 0.25,
          roughness: 0.35,
          metalness: 0.2,
        })
      );
      const scatterPos = new THREE.Vector3(
        Math.cos(angle) * (2.6 + (i % 2) * 0.8),
        Math.sin(angle * 1.4) * 1.85,
        Math.sin(angle) * 1.4 - 0.8
      );
      const orbitPos = new THREE.Vector3(
        Math.cos(angle) * 1.72,
        0.2 + Math.sin(angle * 2) * 0.55,
        Math.sin(angle) * 1.1
      );
      cards.push({ mesh, scatterPos, orbitPos, angle });
      scene.add(mesh);
    });

    // Instanced spark motes around concept core
    const sparkCount = isMobile ? 36 : 72;
    const sparks = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(0.035, 0),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 }),
      sparkCount
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < sparkCount; i++) {
      const a = (i / sparkCount) * Math.PI * 2;
      const r = 1.3 + (i % 5) * 0.45;
      dummy.position.set(Math.cos(a) * r, (Math.sin(a * 3) * 1.4), Math.sin(a) * r * 0.7);
      dummy.scale.setScalar(0.5 + (i % 3) * 0.35);
      dummy.updateMatrix();
      sparks.setMatrixAt(i, dummy.matrix);
    }
    sparks.instanceMatrix.needsUpdate = true;
    sparks.computeBoundingSphere();
    scene.add(sparks);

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
        const c = THREE.MathUtils.clamp(clarityRef.current, 0, 1);

        filament.rotation.y += dt * (0.6 + c * 1.2);
        filament.rotation.x += dt * 0.4;
        filamentMat.emissiveIntensity = 0.75 + c * 1.2 + Math.sin(elapsed * 2.4) * 0.18;
        bulbLight.intensity = 10 + c * 14;
        bulbGroup.position.y = Math.sin(elapsed * 0.9) * 0.08;
        haloRing.rotation.z += dt * 0.35;

        for (let i = 0; i < cards.length; i++) {
          const item = cards[i];
          const a = item.angle + elapsed * (0.18 + c * 0.18);
          const ox = Math.cos(a) * (1.72 + (1 - c) * 0.9);
          const oy = 0.2 + Math.sin(a * 1.5 + i) * (0.55 + (1 - c) * 0.7);
          const oz = Math.sin(a) * (1.1 + (1 - c) * 0.45);
          item.mesh.position.x = THREE.MathUtils.damp(item.mesh.position.x, ox, 4.0, dt);
          item.mesh.position.y = THREE.MathUtils.damp(item.mesh.position.y, oy, 4.0, dt);
          item.mesh.position.z = THREE.MathUtils.damp(item.mesh.position.z, oz, 4.0, dt);
          item.mesh.rotation.y = THREE.MathUtils.damp(
            item.mesh.rotation.y,
            -a * 0.35 + (1 - c) * Math.sin(elapsed + i) * 0.8,
            3.5,
            dt
          );
          item.mesh.rotation.z = THREE.MathUtils.damp(
            item.mesh.rotation.z,
            (1 - c) * Math.cos(elapsed * 0.8 + i) * 0.45,
            3.5,
            dt
          );
        }

        sparks.rotation.y -= dt * 0.06;
        renderer.render(scene, camera);
      }

      pacer.scheduleNext(tick);
    };

    renderer.render(scene, camera);
    pacer.scheduleNext(tick);

    return () => {
      stopped = true;
      pacer.dispose();
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeSceneResources(scene, renderer, envTarget);
    };
  }, [force2D]);

  if (fallbackActive) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6">
        <div className="w-44 h-44 rounded-full border border-cyan-400/35 bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-violet-500/15 flex flex-col items-center justify-center text-center animate-orbit-float">
          <Lightbulb className="w-12 h-12 text-cyan-300" aria-hidden="true" />
          <span className="mt-2 text-xs font-medium text-cyan-100">Concept Clear</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="concept-story-3d-canvas"
      className="w-full h-full"
      aria-label="3D animation of scattered notes and formulas uniting into a glowing concept lightbulb"
    />
  );
}
