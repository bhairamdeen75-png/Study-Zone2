import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BRAND_ASSETS, assetUrl } from '../data/brand';
import {
  SceneControlState,
  attachRoomEnvironment,
  createFramePacer,
  createSceneOrbitControls,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  isWebGLAvailable,
  loadSafeTexture,
} from '../utils/webgl';

import type { GuruMode } from '../data/brand';

interface KushAiOrbCanvasProps {
  accentHex: string;
  shapeVariant?: GuruMode['shapeVariant'];
  force2D?: boolean;
  controlsState?: SceneControlState;
}

const _accentColor = new THREE.Color('#a855f7');
const DEFAULT_KUSH_CAM = new THREE.Vector3(0, 0.25, 5.4);
const DEFAULT_KUSH_TARGET = new THREE.Vector3(0, 0, 0);

export function KushAiOrbCanvas({
  accentHex,
  shapeVariant = 'orb',
  force2D = false,
  controlsState,
}: KushAiOrbCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef(accentHex);
  const shapeRef = useRef<GuruMode['shapeVariant']>(shapeVariant);
  const controlsRef = useRef<ReturnType<typeof createSceneOrbitControls> | null>(null);
  const resetAnimRef = useRef(false);
  const interactiveRef = useRef(controlsState?.interactive ?? false);
  const autoRotateRef = useRef(controlsState?.autoRotate ?? false);
  const [fallbackActive, setFallbackActive] = useState(force2D);

  accentRef.current = accentHex;
  shapeRef.current = shapeVariant;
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
    camera.position.copy(DEFAULT_KUSH_CAM);

    const controls = createSceneOrbitControls(camera, renderer.domElement, {
      target: [DEFAULT_KUSH_TARGET.x, DEFAULT_KUSH_TARGET.y, DEFAULT_KUSH_TARGET.z],
      minDistance: 3.1,
      maxDistance: 11,
      autoRotateSpeed: 1.0,
    });
    const isFine = window.matchMedia('(pointer: fine)').matches;
    controls.enabled = interactiveRef.current || isFine;
    controls.autoRotate = autoRotateRef.current;
    renderer.domElement.style.touchAction = interactiveRef.current ? 'none' : 'pan-y';
    controls.addEventListener('start', () => {
      resetAnimRef.current = false;
    });
    controlsRef.current = controls;

    scene.add(new THREE.HemisphereLight(0xc4b5fd, 0x090d1f, 0.8));
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(3, 5, 4);
    scene.add(key);
    const coreLight = new THREE.PointLight(0xa855f7, 16, 15);
    coreLight.position.set(0, 0, 1.5);
    scene.add(coreLight);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Outer translucent crystal lattice (changes shape per Guru mode)
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b0764,
      metalness: 0.2,
      roughness: 0.14,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });

    const variantGroups: Record<GuruMode['shapeVariant'], THREE.Group> = {
      orb: new THREE.Group(),
      radar: new THREE.Group(),
      'book-crystal': new THREE.Group(),
      knot: new THREE.Group(),
      octa: new THREE.Group(),
      prism: new THREE.Group(),
      lens: new THREE.Group(),
    };

    // orb: icosahedron shell + wireframe
    variantGroups.orb.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.52, 2), shellMat));
    variantGroups.orb.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.58, 1), wireMat));

    // radar: concentric swept rings
    for (let i = 0; i < 3; i++) {
      const rRing = new THREE.Mesh(new THREE.TorusGeometry(1.18 + i * 0.24, 0.032, 10, 48), wireMat);
      rRing.rotation.x = Math.PI * 0.25 + i * 0.55;
      rRing.rotation.y = i * 0.7;
      variantGroups.radar.add(rRing);
    }

    // book-crystal: twin angled faceted slabs like open crystalline book
    const leftLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.65, 0.18), shellMat);
    leftLeaf.position.set(-0.66, 0, 0.08);
    leftLeaf.rotation.y = 0.42;
    const rightLeaf = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.65, 0.18), shellMat);
    rightLeaf.position.set(0.66, 0, 0.08);
    rightLeaf.rotation.y = -0.42;
    const bookWire = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.72, 0.55), wireMat);
    variantGroups['book-crystal'].add(leftLeaf, rightLeaf, bookWire);

    // knot: torus knot for Coding & Reasoning
    variantGroups.knot.add(new THREE.Mesh(new THREE.TorusKnotGeometry(1.15, 0.2, 64, 14), wireMat));
    variantGroups.knot.add(new THREE.Mesh(new THREE.TorusKnotGeometry(1.12, 0.16, 48, 10), shellMat));

    // octa: faceted octahedron + inner cube for Programming
    variantGroups.octa.add(new THREE.Mesh(new THREE.OctahedronGeometry(1.68, 0), wireMat));
    variantGroups.octa.add(new THREE.Mesh(new THREE.BoxGeometry(1.82, 1.82, 1.82), shellMat));

    // prism: triangular fast-response prism
    variantGroups.prism.add(new THREE.Mesh(new THREE.ConeGeometry(1.52, 2.35, 3), wireMat));
    variantGroups.prism.add(new THREE.Mesh(new THREE.ConeGeometry(1.42, 2.2, 3), shellMat));

    // lens: camera-aperture double torus + glass dome
    const lensOuter = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.12, 14, 48), shellMat);
    const lensWire = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.03, 10, 36), wireMat);
    const lensDome = new THREE.Mesh(new THREE.SphereGeometry(1.36, 20, 20), shellMat);
    lensDome.scale.set(1, 1, 0.35);
    variantGroups.lens.add(lensOuter, lensWire, lensDome);

    const lattice = new THREE.Group();
    (Object.keys(variantGroups) as GuruMode['shapeVariant'][]).forEach((key) => {
      const grp = variantGroups[key];
      const active = key === shapeRef.current;
      grp.scale.setScalar(active ? 1 : 0.001);
      grp.visible = active;
      lattice.add(grp);
    });
    coreGroup.add(lattice);

    // 3 orbiting data rings
    const ringMatA = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0xa855f7,
      emissiveIntensity: 0.9,
      metalness: 0.7,
      roughness: 0.2,
    });
    const ringA = new THREE.Mesh(new THREE.TorusGeometry(2.02, 0.025, 12, 72), ringMatA);
    ringA.rotation.x = Math.PI * 0.42;
    coreGroup.add(ringA);

    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(2.26, 0.018, 12, 72),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.85,
        metalness: 0.7,
        roughness: 0.25,
      })
    );
    ringB.rotation.set(Math.PI * 0.25, Math.PI * 0.35, 0);
    coreGroup.add(ringB);

    // Central Kush AI official logo disc
    const logoTex = loadSafeTexture(assetUrl(BRAND_ASSETS.kushAiLogo), renderer);
    const discBacking = new THREE.Mesh(
      new THREE.CylinderGeometry(0.88, 0.88, 0.14, 32),
      new THREE.MeshPhysicalMaterial({ color: 0x1e1b4b, metalness: 0.88, roughness: 0.22 })
    );
    discBacking.rotation.x = Math.PI / 2;
    coreGroup.add(discBacking);

    const logoFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.82, 32),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: logoTex,
        emissive: 0xffffff,
        emissiveMap: logoTex,
        emissiveIntensity: 0.26,
        roughness: 0.2,
      })
    );
    logoFace.position.z = 0.08;
    coreGroup.add(logoFace);

    // Orbiting neural data motes
    const count = 48;
    const motes = new THREE.InstancedMesh(
      new THREE.OctahedronGeometry(0.055, 0),
      new THREE.MeshStandardMaterial({ color: 0xe879f9, emissive: 0xc084fc, emissiveIntensity: 0.9 }),
      count
    );
    const dummy = new THREE.Object3D();
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 1.9 + (i % 4) * 0.25;
      dummy.position.set(Math.cos(a) * r, Math.sin(a * 1.7) * 0.95, Math.sin(a) * r * 0.65);
      dummy.scale.setScalar(0.55 + (i % 3) * 0.35);
      dummy.updateMatrix();
      motes.setMatrixAt(i, dummy.matrix);
    }
    motes.instanceMatrix.needsUpdate = true;
    motes.computeBoundingSphere();
    coreGroup.add(motes);

    // Floating holographic chat / info panels orbiting the sphere
    const holoPanels: THREE.Mesh[] = [];
    const panelGeo = new THREE.BoxGeometry(0.68, 0.34, 0.025);
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i === 0 ? 0x06b6d4 : i === 1 ? 0xa855f7 : 0xec4899,
        emissive: i === 0 ? 0x0891b2 : i === 1 ? 0x7c3aed : 0xbe185d,
        emissiveIntensity: 0.55,
        transparent: true,
        opacity: 0.58,
        roughness: 0.18,
        metalness: 0.5,
      });
      const panel = new THREE.Mesh(panelGeo, mat);
      const angle = (i / 3) * Math.PI * 2;
      panel.position.set(Math.cos(angle) * 2.35, Math.sin(angle * 2) * 0.6, Math.sin(angle) * 1.15);
      panel.userData = { angle, radius: 2.35, yOffset: (i - 1) * 0.45 };
      holoPanels.push(panel);
      coreGroup.add(panel);
    }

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
        _accentColor.set(accentRef.current);
        coreLight.color.lerp(_accentColor, 1 - Math.exp(-4 * dt));
        ringMatA.emissive.lerp(_accentColor, 1 - Math.exp(-4 * dt));
        wireMat.color.lerp(_accentColor, 1 - Math.exp(-4 * dt));

        lattice.rotation.y += dt * 0.25;
        lattice.rotation.x += dt * 0.11;
        // Smoothly morph visible Guru geometry variant
        (Object.keys(variantGroups) as GuruMode['shapeVariant'][]).forEach((key) => {
          const grp = variantGroups[key];
          const target = key === shapeRef.current ? 1 : 0;
          const next = THREE.MathUtils.damp(grp.scale.x, target, 8, dt);
          grp.scale.setScalar(Math.max(next, 0.001));
          grp.visible = next > 0.02;
        });
        ringA.rotation.z += dt * 0.35;
        ringB.rotation.z -= dt * 0.26;
        motes.rotation.y -= dt * 0.22;
        coreGroup.position.y = Math.sin(elapsed * 1.1) * 0.12;
        for (let i = 0; i < holoPanels.length; i++) {
          const panel = holoPanels[i];
          const data = panel.userData as { angle: number; radius: number; yOffset: number };
          const theta = data.angle + elapsed * 0.28;
          panel.position.set(
            Math.cos(theta) * data.radius,
            data.yOffset + Math.sin(elapsed * 1.2 + i * 2.1) * 0.14,
            Math.sin(theta) * 1.2
          );
          panel.lookAt(0, data.yOffset * 0.4, 3.6);
        }
        if (resetAnimRef.current) {
          camera.position.lerp(DEFAULT_KUSH_CAM, 1 - Math.exp(-6 * dt));
          controls.target.lerp(DEFAULT_KUSH_TARGET, 1 - Math.exp(-6 * dt));
          if (camera.position.distanceTo(DEFAULT_KUSH_CAM) < 0.03) {
            camera.position.copy(DEFAULT_KUSH_CAM);
            controls.target.copy(DEFAULT_KUSH_TARGET);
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
      disposeSceneResources(scene, renderer, envTarget);
    };
  }, [force2D]);

  if (fallbackActive) {
    return (
      <div className="w-full h-full flex items-center justify-center p-6">
        <div className="relative flex items-center justify-center w-56 h-56 rounded-full border border-violet-400/35 bg-gradient-to-br from-violet-950/60 to-indigo-950/30 animate-orbit-float">
          <img
            src={assetUrl(BRAND_ASSETS.kushAiLogo)}
            alt="Kush AI"
            className="w-28 h-28 rounded-3xl object-cover shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="kush-ai-3d-canvas"
      className="w-full h-full"
      aria-label="3D Kush AI neural sphere"
    />
  );
}
