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

interface StudioLabCanvasProps {
  activeAccentHex?: string;
  activeAreaId?: string;
  force2D?: boolean;
  controlsState?: SceneControlState;
}

const _studioTargetColor = new THREE.Color('#d946ef');
const DEFAULT_STUDIO_CAM = new THREE.Vector3(0.3, 0.35, 6.2);
const DEFAULT_STUDIO_TARGET = new THREE.Vector3(0, 0, 0);

export function StudioLabCanvas({
  activeAccentHex = '#d946ef',
  activeAreaId = 'ai-photo',
  force2D = false,
  controlsState,
}: StudioLabCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const accentRef = useRef(activeAccentHex);
  const areaRef = useRef(activeAreaId);
  const controlsRef = useRef<ReturnType<typeof createSceneOrbitControls> | null>(null);
  const resetAnimRef = useRef(false);
  const interactiveRef = useRef(controlsState?.interactive ?? false);
  const autoRotateRef = useRef(controlsState?.autoRotate ?? false);
  const [fallbackActive, setFallbackActive] = useState(force2D);

  accentRef.current = activeAccentHex;
  areaRef.current = activeAreaId;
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
    camera.position.copy(DEFAULT_STUDIO_CAM);

    const controls = createSceneOrbitControls(camera, renderer.domElement, {
      target: [DEFAULT_STUDIO_TARGET.x, DEFAULT_STUDIO_TARGET.y, DEFAULT_STUDIO_TARGET.z],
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

    scene.add(new THREE.HemisphereLight(0xf5d0fe, 0x090d1f, 0.78));
    const key = new THREE.DirectionalLight(0xfff1dc, 1.75);
    key.position.set(4, 5, 5);
    scene.add(key);
    const magLight = new THREE.PointLight(0xd946ef, 15, 16);
    magLight.position.set(-3, 2, 3);
    scene.add(magLight);
    const cyanLight = new THREE.PointLight(0x06b6d4, 14, 16);
    cyanLight.position.set(3, -1, 3);
    scene.add(cyanLight);

    const studioGroup = new THREE.Group();
    scene.add(studioGroup);

    const frameMat = new THREE.MeshPhysicalMaterial({
      color: 0x162038,
      metalness: 0.9,
      roughness: 0.24,
      clearcoat: 0.5,
    });

    // Main floating design canvas with REAL Kush AI Studio logo
    const mainFrame = new THREE.Mesh(
      new THREE.ExtrudeGeometry(createRoundedRectShape(2.65, 2.65, 0.28), {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.025,
        bevelSize: 0.025,
        bevelSegments: 2,
      }),
      frameMat
    );
    mainFrame.position.set(-0.2, 0.12, -0.1);
    mainFrame.rotation.y = 0.2;
    studioGroup.add(mainFrame);

    const studioLogoTex = loadSafeTexture(assetUrl(BRAND_ASSETS.kushAiStudioLogo), renderer);
    const logoPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.38, 2.38),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: studioLogoTex,
        emissive: 0xffffff,
        emissiveMap: studioLogoTex,
        emissiveIntensity: 0.16,
        roughness: 0.22,
      })
    );
    logoPlane.position.set(-0.2, 0.12, 0.04);
    logoPlane.rotation.y = 0.2;
    studioGroup.add(logoPlane);

    // Floating holographic editor panel on left
    const panelLeft = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 1.45, 0.05),
      new THREE.MeshPhysicalMaterial({
        color: 0x06b6d4,
        emissive: 0x0891b2,
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.65,
        roughness: 0.2,
      })
    );
    panelLeft.position.set(-2.15, -0.25, 0.65);
    panelLeft.rotation.y = 0.45;
    studioGroup.add(panelLeft);

    // Animated 3D color palette bars
    const paletteColors = [0x06b6d4, 0x3b82f6, 0x8b5cf6, 0xd946ef, 0xf43f5e];
    const barGroup = new THREE.Group();
    barGroup.position.set(-2.05, -0.2, 0.85);
    barGroup.rotation.y = 0.45;
    paletteColors.forEach((hex, idx) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.14, 0.04),
        new THREE.MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: 0.6,
          roughness: 0.3,
        })
      );
      bar.position.y = (idx - 2) * 0.22;
      barGroup.add(bar);
    });
    studioGroup.add(barGroup);

    // Holographic tool sculpture on the right — morphs per selected Studio area
    const sculpture = new THREE.Group();
    sculpture.position.set(1.95, 0.42, 0.58);
    studioGroup.add(sculpture);

    const holoMat = new THREE.MeshPhysicalMaterial({
      color: 0xa78bfa,
      metalness: 0.78,
      roughness: 0.18,
      clearcoat: 0.8,
      emissive: 0x6d28d9,
      emissiveIntensity: 0.42,
    });
    const accentHoloMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.7,
      roughness: 0.25,
      metalness: 0.5,
    });

    const toolModels: Record<string, THREE.Group> = {};
    const makeToolGroup = (id: string) => {
      const g = new THREE.Group();
      toolModels[id] = g;
      sculpture.add(g);
      return g;
    };

    // ai-photo: layered camera aperture frame
    const aiPhoto = makeToolGroup('ai-photo');
    aiPhoto.add(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 12, 32), holoMat));
    aiPhoto.add(new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.14), accentHoloMat));

    // design: floating poster grid blocks
    const design = makeToolGroup('design');
    for (let i = 0; i < 4; i++) {
      const tile = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.08), i % 2 === 0 ? holoMat : accentHoloMat);
      tile.position.set((i % 2 === 0 ? -1 : 1) * 0.28, (i < 2 ? 1 : -1) * 0.28, 0);
      design.add(tile);
    }

    // study-studio: mind-map node graph
    const studyStudio = makeToolGroup('study-studio');
    studyStudio.add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), accentHoloMat));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), holoMat);
      node.position.set(Math.cos(a) * 0.58, Math.sin(a) * 0.52, 0);
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.56, 8), holoMat);
      spoke.position.set(Math.cos(a) * 0.28, Math.sin(a) * 0.26, 0);
      spoke.rotation.z = a - Math.PI / 2;
      studyStudio.add(node, spoke);
    }

    // slides: fanned presentation deck
    const slides = makeToolGroup('slides');
    for (let i = 0; i < 3; i++) {
      const card = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.54, 0.05), i === 1 ? accentHoloMat : holoMat);
      card.position.set((i - 1) * 0.16, (i - 1) * 0.12, (i - 1) * 0.16);
      card.rotation.y = (i - 1) * 0.18;
      slides.add(card);
    }

    // documents: neat stacked document sheets
    const documents = makeToolGroup('documents');
    for (let i = 0; i < 4; i++) {
      const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.07, 0.84), i === 3 ? accentHoloMat : holoMat);
      sheet.position.y = (i - 1.5) * 0.18;
      sheet.rotation.y = i * 0.1;
      documents.add(sheet);
    }

    // photo-lab: prism lens crystal
    const photoLab = makeToolGroup('photo-lab');
    photoLab.add(new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.05, 3), holoMat));
    const pRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.03, 10, 36), accentHoloMat);
    pRing.rotation.x = Math.PI / 2;
    photoLab.add(pRing);

    // 3d-lab: signature torus knot
    const lab3d = makeToolGroup('3d-lab');
    lab3d.add(new THREE.Mesh(new THREE.TorusKnotGeometry(0.48, 0.14, 64, 14), holoMat));

    // projects-brand-kit: color palette cubes
    const brandKit = makeToolGroup('projects-brand-kit');
    const cubeColors = [0x06b6d4, 0x3b82f6, 0x8b5cf6, 0xd946ef];
    cubeColors.forEach((hex, idx) => {
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.32, 0.32),
        new THREE.MeshStandardMaterial({ color: hex, emissive: hex, emissiveIntensity: 0.45, roughness: 0.25 })
      );
      cube.position.set((idx % 2 === 0 ? -1 : 1) * 0.28, (idx < 2 ? 1 : -1) * 0.28, idx % 2 === 0 ? 0.12 : -0.12);
      brandKit.add(cube);
    });

    Object.keys(toolModels).forEach((key) => {
      const active = key === areaRef.current;
      toolModels[key].scale.setScalar(active ? 1 : 0.001);
      toolModels[key].visible = active;
    });

    // Accent crystal octahedron below sculpture
    const gem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.75,
        metalness: 0.65,
        roughness: 0.15,
      })
    );
    gem.position.set(1.85, -0.82, 0.45);
    studioGroup.add(gem);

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
        _studioTargetColor.set(accentRef.current);
        magLight.color.lerp(_studioTargetColor, 1 - Math.exp(-3.5 * dt));
        studioGroup.position.y = Math.sin(elapsed * 0.85) * 0.1;
        sculpture.rotation.y += dt * 0.45;
        sculpture.rotation.x += dt * 0.18;
        Object.keys(toolModels).forEach((key) => {
          const g = toolModels[key];
          const target = key === areaRef.current ? 1 : 0;
          const next = THREE.MathUtils.damp(g.scale.x, target, 8, dt);
          g.scale.setScalar(Math.max(next, 0.001));
          g.visible = next > 0.02;
        });
        gem.rotation.y -= dt * 0.65;
        gem.position.y = -0.82 + Math.cos(elapsed * 1.4) * 0.12;
        panelLeft.position.y = -0.25 + Math.sin(elapsed * 1.05 + 1) * 0.08;
        barGroup.position.y = -0.2 + Math.sin(elapsed * 1.05 + 1) * 0.08;
        if (resetAnimRef.current) {
          camera.position.lerp(DEFAULT_STUDIO_CAM, 1 - Math.exp(-6 * dt));
          controls.target.lerp(DEFAULT_STUDIO_TARGET, 1 - Math.exp(-6 * dt));
          if (camera.position.distanceTo(DEFAULT_STUDIO_CAM) < 0.03) {
            camera.position.copy(DEFAULT_STUDIO_CAM);
            controls.target.copy(DEFAULT_STUDIO_TARGET);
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
        <div className="p-4 rounded-3xl bg-white/5 border border-fuchsia-400/30 animate-orbit-float">
          <img
            src={assetUrl(BRAND_ASSETS.kushAiStudioLogo)}
            alt="Kush AI Studio"
            className="w-48 h-48 rounded-2xl object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="studio-3d-canvas"
      className="w-full h-full"
      aria-label="Interactive 3D Kush AI Studio creative environment"
    />
  );
}
