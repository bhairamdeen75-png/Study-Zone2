import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BRAND_ASSETS, assetUrl } from '../data/brand';
import {
  attachRoomEnvironment,
  createFramePacer,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  isMobileViewport,
  isWebGLAvailable,
  loadSafeTexture,
} from '../utils/webgl';

interface TeamVbBrandCanvasProps {
  force2D?: boolean;
  /** Optional "particles" mode for Founders hero where particles spell out TEAMVB */
  variant?: 'emblem' | 'particles';
}

function sampleTextParticlePositions(text: string, step: number): Float32Array {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 140;
  const ctx = canvas.getContext('2d');
  const coords: number[] = [];
  if (ctx) {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#fff';
    ctx.font = '800 96px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    for (let y = 0; y < canvas.height; y += step) {
      for (let x = 0; x < canvas.width; x += step) {
        const idx = (y * canvas.width + x) * 4;
        if (img[idx] > 140) {
          coords.push(
            (x - canvas.width / 2) * 0.0115,
            (canvas.height / 2 - y) * 0.0115,
            (Math.random() - 0.5) * 0.24
          );
        }
      }
    }
  }
  return new Float32Array(coords);
}

/**
 * Scene I: TEAMVB brand emblem with optional swirling particle constellation
 * that forms the TEAMVB wordmark (used on Home, TEAMVB page, and Founders Hero).
 */
export function TeamVbBrandCanvas({
  force2D = false,
  variant = 'emblem',
}: TeamVbBrandCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackActive, setFallbackActive] = useState(force2D);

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
    let stopped = false;
    let isVisible = true;

    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      30
    );
    camera.position.set(0, 0.05, variant === 'particles' ? 4.4 : 5.2);

    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.8));
    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(4, 4, 5);
    scene.add(key);
    const cyan = new THREE.PointLight(0x06b6d4, 16, 14);
    cyan.position.set(-3, 0, 2);
    scene.add(cyan);
    const magenta = new THREE.PointLight(0xd946ef, 14, 14);
    magenta.position.set(3, 0, 2);
    scene.add(magenta);

    const group = new THREE.Group();
    scene.add(group);

    let particlesObj: THREE.Points | null = null;
    let cyanArc: THREE.Mesh | null = null;
    let redArc: THREE.Mesh | null = null;

    if (variant === 'particles') {
      const targetPos = sampleTextParticlePositions('TEAMVB', isMobile ? 5 : 4);
      const count = targetPos.length / 3;
      const startPos = new Float32Array(targetPos.length);
      const colors = new Float32Array(targetPos.length);
      const cA = new THREE.Color('#22d3ee');
      const cB = new THREE.Color('#a78bfa');
      const cC = new THREE.Color('#f472b6');
      const work = new THREE.Color();

      const spread = isSoftwareGl ? 0.02 : 0.45;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        startPos[i3] = targetPos[i3] + (Math.random() - 0.5) * spread;
        startPos[i3 + 1] = targetPos[i3 + 1] + (Math.random() - 0.5) * spread;
        startPos[i3 + 2] = targetPos[i3 + 2] + (Math.random() - 0.5) * spread;
        const t = (targetPos[i3] + 2.8) / 5.6;
        const clampedT = THREE.MathUtils.clamp(t, 0, 1);
        work.lerpColors(clampedT < 0.5 ? cA : cB, clampedT < 0.5 ? cB : cC, (clampedT % 0.5) * 2);
        colors[i3] = work.r;
        colors[i3 + 1] = work.g;
        colors[i3 + 2] = work.b;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(startPos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      const mat = new THREE.PointsMaterial({
        size: isMobile ? 0.088 : 0.082,
        vertexColors: true,
        transparent: true,
        opacity: 0.96,
      });
      particlesObj = new THREE.Points(geo, mat);
      particlesObj.userData = { targetPos };
      group.add(particlesObj);
    } else {
      // Metallic bevel disc + real TEAMVB emblem + particle halo
      const metalDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(1.26, 1.32, 0.22, 48),
        new THREE.MeshPhysicalMaterial({
          color: 0x1e293b,
          metalness: 0.94,
          roughness: 0.2,
          clearcoat: 0.7,
        })
      );
      metalDisc.rotation.x = Math.PI / 2;
      group.add(metalDisc);

      const faceMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.22,
        metalness: 0.25,
        emissive: 0xffffff,
        emissiveIntensity: 0.24,
      });
      const vbTex = loadSafeTexture(assetUrl(BRAND_ASSETS.teamvbLogo), renderer, () => {
        faceMat.needsUpdate = true;
        if (!stopped && isVisible) renderer.render(scene, camera);
      });
      faceMat.map = vbTex;
      faceMat.emissiveMap = vbTex;

      const front = new THREE.Mesh(new THREE.CircleGeometry(1.16, 48), faceMat);
      front.position.z = 0.12;
      group.add(front);

      const back = new THREE.Mesh(new THREE.CircleGeometry(1.16, 48), faceMat);
      back.position.z = -0.12;
      back.rotation.y = Math.PI;
      group.add(back);

      cyanArc = new THREE.Mesh(
        new THREE.TorusGeometry(1.56, 0.042, 12, 64, Math.PI * 0.92),
        new THREE.MeshStandardMaterial({
          color: 0x22d3ee,
          emissive: 0x06b6d4,
          emissiveIntensity: 1.0,
          metalness: 0.7,
          roughness: 0.2,
        })
      );
      cyanArc.rotation.z = Math.PI * 0.54;
      group.add(cyanArc);

      redArc = new THREE.Mesh(
        new THREE.TorusGeometry(1.56, 0.042, 12, 64, Math.PI * 0.92),
        new THREE.MeshStandardMaterial({
          color: 0xf43f5e,
          emissive: 0xe11d48,
          emissiveIntensity: 0.95,
          metalness: 0.7,
          roughness: 0.2,
        })
      );
      redArc.rotation.z = -Math.PI * 0.46;
      group.add(redArc);

      // Subtle swirling particle dust forming an aura ring around emblem
      const dustCount = isMobile ? 42 : 84;
      const dustPos = new Float32Array(dustCount * 3);
      for (let i = 0; i < dustCount; i++) {
        const a = (i / dustCount) * Math.PI * 2;
        const r = 1.78 + (i % 4) * 0.22;
        dustPos[i * 3] = Math.cos(a) * r;
        dustPos[i * 3 + 1] = Math.sin(a) * r;
        dustPos[i * 3 + 2] = Math.sin(a * 3) * 0.35;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
      particlesObj = new THREE.Points(
        dustGeo,
        new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.045, transparent: true, opacity: 0.75 })
      );
      group.add(particlesObj);
    }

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

    const tick = () => {
      if (stopped) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (isVisible && !document.hidden) {
        elapsed += dt;
        if (variant === 'particles' && particlesObj) {
          const posAttr = particlesObj.geometry.getAttribute('position') as THREE.BufferAttribute;
          const target = particlesObj.userData.targetPos as Float32Array;
          const arr = posAttr.array as Float32Array;
          const factor = 1 - Math.exp(-3.2 * dt);
          for (let i = 0; i < arr.length; i += 3) {
            arr[i] += (target[i] - arr[i]) * factor;
            arr[i + 1] +=
              (target[i + 1] + Math.sin(elapsed * 1.4 + i * 0.05) * 0.025 - arr[i + 1]) * factor;
            arr[i + 2] += (target[i + 2] - arr[i + 2]) * factor;
          }
          posAttr.needsUpdate = true;
          group.rotation.y = Math.sin(elapsed * 0.45) * 0.16;
          group.rotation.x = Math.cos(elapsed * 0.35) * 0.06;
        } else {
          group.rotation.y = Math.sin(elapsed * 0.6) * 0.4;
          group.position.y = Math.sin(elapsed * 1.1) * 0.08;
          if (cyanArc) cyanArc.rotation.z = Math.PI * 0.54 + elapsed * 0.25;
          if (redArc) redArc.rotation.z = -Math.PI * 0.46 + elapsed * 0.25;
          if (particlesObj) particlesObj.rotation.z -= dt * 0.18;
        }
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
  }, [force2D, variant]);

  if (fallbackActive) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6">
        {variant === 'particles' ? (
          <p className="text-4xl sm:text-6xl font-bold tracking-[0.2em] text-universe-gradient">
            TEAMVB
          </p>
        ) : (
          <img
            src={assetUrl(BRAND_ASSETS.teamvbLogo)}
            alt="TEAMVB emblem"
            className="w-48 h-48 rounded-full object-cover shadow-2xl border border-cyan-400/40"
            referrerPolicy="no-referrer"
          />
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid={variant === 'particles' ? 'teamvb-particles-canvas' : 'teamvb-3d-canvas'}
      className="w-full h-full"
      aria-label={
        variant === 'particles'
          ? '3D particle constellation forming the TEAMVB logo'
          : '3D metallic TEAMVB brand emblem'
      }
    />
  );
}
