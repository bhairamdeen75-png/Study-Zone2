import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BRAND_ASSETS, assetUrl } from '../data/brand';
import {
  attachRoomEnvironment,
  createFramePacer,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  isWebGLAvailable,
  loadSafeTexture,
} from '../utils/webgl';

interface TeamVbBrandCanvasProps {
  force2D?: boolean;
}

export function TeamVbBrandCanvas({ force2D = false }: TeamVbBrandCanvasProps) {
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
    const renderer = createStudioRenderer(container, isSoftwareGl, true);
    const scene = new THREE.Scene();
    const envTarget = attachRoomEnvironment(scene, renderer);

    const camera = new THREE.PerspectiveCamera(
      38,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      30
    );
    camera.position.set(0, 0.1, 5.2);

    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.8));
    const key = new THREE.DirectionalLight(0xffffff, 1.8);
    key.position.set(4, 4, 5);
    scene.add(key);
    const cyan = new THREE.PointLight(0x06b6d4, 16, 14);
    cyan.position.set(-3, 0, 2);
    scene.add(cyan);
    const crimson = new THREE.PointLight(0xf43f5e, 14, 14);
    crimson.position.set(3, 0, 2);
    scene.add(crimson);

    const group = new THREE.Group();
    scene.add(group);

    // Metallic bevel disc
    const metalDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.32, 1.38, 0.24, 48),
      new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        metalness: 0.94,
        roughness: 0.2,
        clearcoat: 0.7,
      })
    );
    metalDisc.rotation.x = Math.PI / 2;
    group.add(metalDisc);

    // Real TEAMVB emblem texture on both front and back faces
    const vbTex = loadSafeTexture(assetUrl(BRAND_ASSETS.teamvbLogo), renderer);
    const faceMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: vbTex,
      roughness: 0.22,
      metalness: 0.25,
      emissive: 0xffffff,
      emissiveMap: vbTex,
      emissiveIntensity: 0.24,
    });
    const front = new THREE.Mesh(new THREE.CircleGeometry(1.22, 48), faceMat);
    front.position.z = 0.13;
    group.add(front);

    const back = new THREE.Mesh(new THREE.CircleGeometry(1.22, 48), faceMat);
    back.position.z = -0.13;
    back.rotation.y = Math.PI;
    group.add(back);

    // Split cyan & magenta/crimson arcs matching TEAMVB logo
    const cyanArc = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.045, 14, 64, Math.PI * 0.92),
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

    const redArc = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.045, 14, 64, Math.PI * 0.92),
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
        group.rotation.y = Math.sin(elapsed * 0.6) * 0.42;
        group.position.y = Math.sin(elapsed * 1.1) * 0.1;
        cyanArc.rotation.z = Math.PI * 0.54 + elapsed * 0.25;
        redArc.rotation.z = -Math.PI * 0.46 + elapsed * 0.25;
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
      disposeSceneResources(scene, renderer, envTarget);
    };
  }, [force2D]);

  if (fallbackActive) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6">
        <img
          src={assetUrl(BRAND_ASSETS.teamvbLogo)}
          alt="TEAMVB emblem"
          className="w-52 h-52 rounded-full object-cover shadow-2xl border border-cyan-400/40"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="teamvb-3d-canvas"
      className="w-full h-full"
      aria-label="3D metallic TEAMVB brand emblem"
    />
  );
}
