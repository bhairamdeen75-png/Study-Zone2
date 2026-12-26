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

interface FooterTransitionCanvasProps {
  force2D?: boolean;
}

export function FooterTransitionCanvas({ force2D = false }: FooterTransitionCanvasProps) {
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
    let isVisible = true;
    let stopped = false;

    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      30
    );
    camera.position.set(0, 0.25, 5.4);

    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.72));
    const cyan = new THREE.PointLight(0x06b6d4, 14, 18);
    cyan.position.set(-4, 0.8, 2);
    scene.add(cyan);
    const magenta = new THREE.PointLight(0xd946ef, 12, 18);
    magenta.position.set(4, 0.6, 2);
    scene.add(magenta);

    // Center TEAMVB glowing emblem disc
    const faceMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 0.28,
      roughness: 0.25,
    });
    const vbTex = loadSafeTexture(assetUrl(BRAND_ASSETS.teamvbLogo), renderer, () => {
      faceMat.needsUpdate = true;
      if (!stopped && isVisible) {
        renderer.render(scene, camera);
      }
    });
    faceMat.map = vbTex;
    faceMat.emissiveMap = vbTex;
    const centerGroup = new THREE.Group();
    scene.add(centerGroup);

    const core = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.62, 0.1, 32),
      new THREE.MeshPhysicalMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.25 })
    );
    core.rotation.x = Math.PI / 2;
    centerGroup.add(core);

    const face = new THREE.Mesh(new THREE.CircleGeometry(0.56, 32), faceMat);
    face.position.z = 0.06;
    centerGroup.add(face);

    // Light trail sweeping arcs
    const trailLeftCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-6, -0.5, -1),
      new THREE.Vector3(-2.6, 0.45, 0.2),
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(2.8, -0.4, 0.2),
      new THREE.Vector3(6, 0.55, -1),
    ]);
    const trailMesh = new THREE.Mesh(
      new THREE.TubeGeometry(trailLeftCurve, 64, 0.018, 8, false),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.95,
        transparent: true,
        opacity: 0.65,
      })
    );
    scene.add(trailMesh);

    const trailRightCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-6, 0.4, -0.8),
      new THREE.Vector3(-2.2, -0.35, 0.4),
      new THREE.Vector3(0, 0, -0.1),
      new THREE.Vector3(2.4, 0.45, 0.35),
      new THREE.Vector3(6, -0.5, -0.8),
    ]);
    const trailMeshB = new THREE.Mesh(
      new THREE.TubeGeometry(trailRightCurve, 64, 0.014, 8, false),
      new THREE.MeshStandardMaterial({
        color: 0xd946ef,
        emissive: 0xa855f7,
        emissiveIntensity: 0.85,
        transparent: true,
        opacity: 0.55,
      })
    );
    scene.add(trailMeshB);

    // Subtle floating polyhedra
    const shapes: THREE.Mesh[] = [];
    const geoOptions = [
      new THREE.OctahedronGeometry(0.18, 0),
      new THREE.IcosahedronGeometry(0.16, 0),
      new THREE.TetrahedronGeometry(0.18, 0),
    ];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(
        geoOptions[i % geoOptions.length],
        new THREE.MeshStandardMaterial({
          color: i % 2 === 0 ? 0x22d3ee : 0xc084fc,
          metalness: 0.78,
          roughness: 0.2,
          emissive: i % 2 === 0 ? 0x0891b2 : 0x7c3aed,
          emissiveIntensity: 0.4,
        })
      );
      m.position.set(-4.2 + i * 1.65 + (i >= 3 ? 0.6 : -0.6), (i % 2 === 0 ? 1 : -1) * 0.65, -0.4);
      m.userData = { baseY: m.position.y, offset: i * 1.1 };
      shapes.push(m);
      scene.add(m);
    }

    // Concentric converging portal vortex rings
    const vortexGroup = new THREE.Group();
    vortexGroup.position.z = -0.75;
    scene.add(vortexGroup);
    const vortexRings: THREE.Mesh[] = [];
    const vortexColors = [0x06b6d4, 0x3b82f6, 0x8b5cf6, 0xd946ef, 0x22d3ee];
    for (let i = 0; i < 5; i++) {
      const vMat = new THREE.MeshStandardMaterial({
        color: vortexColors[i % vortexColors.length],
        emissive: vortexColors[i % vortexColors.length],
        emissiveIntensity: 0.9,
        transparent: true,
        opacity: 0.45,
        roughness: 0.25,
        metalness: 0.6,
      });
      const vRing = new THREE.Mesh(new THREE.TorusGeometry(1.1 + i * 0.42, 0.018, 10, 72), vMat);
      vRing.userData = { phase: i * 0.2 };
      vortexRings.push(vRing);
      vortexGroup.add(vRing);
    }

    // Light instanced particles
    const count = 48;
    const dust = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(0.032, 0),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc }),
      count
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      dummy.position.set((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 2.6, (Math.random() - 0.5) * 2);
      dummy.scale.setScalar(0.5 + Math.random() * 0.8);
      dummy.updateMatrix();
      dust.setMatrixAt(i, dummy.matrix);
    }
    dust.instanceMatrix.needsUpdate = true;
    dust.computeBoundingSphere();
    scene.add(dust);

    const onResize = () => {
      if (!container) return;
      camera.aspect = Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(Math.max(container.clientWidth, 1), Math.max(container.clientHeight, 1));
    };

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
        centerGroup.rotation.y = Math.sin(elapsed * 0.65) * 0.35;
        centerGroup.position.y = Math.sin(elapsed * 1.1) * 0.08;
        vortexGroup.rotation.z += dt * 0.22;
        for (let i = 0; i < vortexRings.length; i++) {
          const r = vortexRings[i];
          const t = (elapsed * 0.26 + r.userData.phase) % 1;
          const scale = 1.65 - t * 1.2;
          r.scale.setScalar(scale);
          r.position.z = -1.6 + t * 1.8;
          (r.material as THREE.MeshStandardMaterial).opacity = Math.sin(t * Math.PI) * 0.55;
        }
        for (const s of shapes) {
          s.rotation.y += dt * 0.55;
          s.rotation.x += dt * 0.3;
          s.position.y = s.userData.baseY + Math.sin(elapsed * 1.2 + s.userData.offset) * 0.12;
        }
        dust.rotation.y += dt * 0.03;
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
      <div className="w-full h-full flex items-center justify-center">
        <img
          src={assetUrl(BRAND_ASSETS.teamvbLogo)}
          alt="TEAMVB"
          className="w-16 h-16 rounded-2xl object-cover opacity-90"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="footer-transition-3d"
      className="w-full h-full"
      aria-hidden="true"
    />
  );
}
