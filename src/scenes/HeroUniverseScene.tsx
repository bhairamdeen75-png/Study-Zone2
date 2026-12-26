import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { BRAND_ASSETS, assetUrl } from '../data/brand';
import { computeHeroStage } from '../utils/universeLogic';
import {
  attachRoomEnvironment,
  createBrushedBumpTexture,
  createFramePacer,
  createPageEdgeTexture,
  createRoundedRectShape,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  isMobileViewport,
  isWebGLAvailable,
  loadSafeTexture,
} from '../utils/webgl';

interface HeroUniverseSceneProps {
  scrollProgress: number;
  force2D?: boolean;
  onStageChange?: (label: 'Study Zone' | 'Kush AI' | 'Kush AI Studio') => void;
}

const _vec3 = new THREE.Vector3();
const _targetColorA = new THREE.Color('#06b6d4');
const _targetColorB = new THREE.Color('#7c3aed');
const _targetColorC = new THREE.Color('#d946ef');
const _workingColor = new THREE.Color();

export function HeroUniverseScene({
  scrollProgress,
  force2D = false,
  onStageChange,
}: HeroUniverseSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef(scrollProgress);
  const onStageRef = useRef(onStageChange);
  const [fallbackActive, setFallbackActive] = useState(force2D);

  scrollRef.current = scrollProgress;
  onStageRef.current = onStageChange;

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
    scene.fog = new THREE.FogExp2(0x040712, 0.048);

    const envTarget = attachRoomEnvironment(scene, renderer);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 60);
    camera.position.set(0.25, 0.4, 9.6);

    // 3-point balanced studio lighting rig (warm key + cool fill + rim)
    const hemi = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.9);
    keyLight.position.set(5.5, 6.5, 6.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x06b6d4, 18, 22, 1.6);
    cyanRim.position.set(-4.5, 2.2, 2.8);
    scene.add(cyanRim);

    const violetRim = new THREE.PointLight(0x8b5cf6, 16, 22, 1.6);
    violetRim.position.set(4.8, -1.2, 2.6);
    scene.add(violetRim);

    const brushedBump = createBrushedBumpTexture();
    const pageEdgeTex = createPageEdgeTexture();

    // Shared materials (varied roughness >= 0.25 between adjacent parts)
    const chassisMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x162038,
      metalness: 0.9,
      roughness: 0.28,
      bumpMap: brushedBump,
      bumpScale: 0.015,
      clearcoat: 0.4,
    });
    const chromeTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 0.6,
    });
    const coverMat = new THREE.MeshStandardMaterial({
      color: 0x0d1530,
      metalness: 0.35,
      roughness: 0.62,
      bumpMap: brushedBump,
      bumpScale: 0.02,
    });
    const pageGlowMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: pageEdgeTex,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.52,
      roughness: 0.45,
      metalness: 0.08,
    });
    const ringCyanMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.05,
      roughness: 0.22,
      metalness: 0.65,
    });
    const ringVioletMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.95,
      roughness: 0.25,
      metalness: 0.6,
    });

    // Main universe pivot
    const universeRoot = new THREE.Group();
    scene.add(universeRoot);

    // ------------------------------------------------------------------
    // 1. COMPOSITE FUTURISTIC DIGITAL BOOK (9+ distinct parts)
    // ------------------------------------------------------------------
    const bookGroup = new THREE.Group();
    bookGroup.position.set(-1.12, 0.04, -0.25);
    bookGroup.rotation.set(0.1, -0.26, 0.05);
    universeRoot.add(bookGroup);

    // Spine cylinder
    const spine = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 2.95, 18, 1, false, 0, Math.PI),
      chassisMetalMat
    );
    spine.rotation.z = Math.PI;
    spine.rotation.y = -Math.PI / 2;
    spine.position.set(-1.08, 0, 0);
    bookGroup.add(spine);

    // Front cover beveled slab
    const coverGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(2.16, 2.95, 0.14), {
      depth: 0.075,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 3,
    });
    const frontCover = new THREE.Mesh(coverGeo, coverMat);
    frontCover.position.set(0, 0, 0.21);
    bookGroup.add(frontCover);

    const backCover = new THREE.Mesh(coverGeo, coverMat);
    backCover.position.set(0, 0, -0.29);
    bookGroup.add(backCover);

    // Glowing fanned page block
    const pagesBlock = new THREE.Mesh(new THREE.BoxGeometry(2.04, 2.76, 0.41), pageGlowMat);
    pagesBlock.position.set(0.06, 0, 0);
    bookGroup.add(pagesBlock);

    // Subtle protruding holographic inner sheet
    const holoSheet = new THREE.Mesh(
      new THREE.BoxGeometry(1.94, 2.66, 0.03),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.78,
        transparent: true,
        opacity: 0.48,
        roughness: 0.2,
      })
    );
    holoSheet.position.set(0.26, 0.04, 0.09);
    holoSheet.rotation.y = 0.26;
    bookGroup.add(holoSheet);

    // Corner metallic clasps (4 parts)
    const claspGeo = new THREE.BoxGeometry(0.3, 0.11, 0.07);
    const claspPositions: Array<[number, number]> = [
      [0.98, 1.32],
      [0.98, -1.32],
      [-0.98, 1.32],
      [-0.98, -1.32],
    ];
    for (const [cx, cy] of claspPositions) {
      const clasp = new THREE.Mesh(claspGeo, chromeTrimMat);
      clasp.position.set(cx, cy, 0.31);
      bookGroup.add(clasp);
    }

    // Center recessed emblem plate with REAL Study Zone logo
    const szLogoTex = loadSafeTexture(assetUrl(BRAND_ASSETS.studyZoneLogo), renderer);
    const emblemFrame = new THREE.Mesh(
      new THREE.ExtrudeGeometry(createRoundedRectShape(1.24, 1.24, 0.26), {
        depth: 0.04,
        bevelEnabled: true,
        bevelThickness: 0.015,
        bevelSize: 0.015,
        bevelSegments: 2,
      }),
      chassisMetalMat
    );
    emblemFrame.position.set(0.02, 0.26, 0.3);
    bookGroup.add(emblemFrame);

    const emblemFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.06, 1.06),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: szLogoTex,
        roughness: 0.3,
        metalness: 0.05,
        emissive: 0xffffff,
        emissiveMap: szLogoTex,
        emissiveIntensity: 0.08,
      })
    );
    emblemFace.position.set(0.02, 0.26, 0.365);
    bookGroup.add(emblemFace);

    // Glowing bottom accent bar on book cover
    const accentBar = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.055, 0.04), ringCyanMat);
    accentBar.position.set(0.02, -0.76, 0.315);
    bookGroup.add(accentBar);

    const accentBarSub = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.035, 0.03), ringVioletMat);
    accentBarSub.position.set(0.02, -0.92, 0.315);
    bookGroup.add(accentBarSub);

    // ------------------------------------------------------------------
    // 2. COMPOSITE 3D SMARTPHONE WITH REAL STUDY ZONE SCREENSHOT (8 parts)
    // ------------------------------------------------------------------
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(1.52, -0.18, -0.35);
    phoneGroup.rotation.set(0.04, -0.32, 0.02);
    universeRoot.add(phoneGroup);

    const phoneFrameGeo = new THREE.ExtrudeGeometry(createRoundedRectShape(1.56, 3.24, 0.24), {
      depth: 0.11,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.026,
      bevelSegments: 3,
    });
    const phoneBody = new THREE.Mesh(phoneFrameGeo, chassisMetalMat);
    phoneBody.position.z = -0.055;
    phoneGroup.add(phoneBody);

    // Outer metallic chamfer trim ring
    const phoneTrim = new THREE.Mesh(
      new THREE.ExtrudeGeometry(createRoundedRectShape(1.6, 3.28, 0.25), {
        depth: 0.025,
        bevelEnabled: false,
      }),
      chromeTrimMat
    );
    phoneTrim.position.z = 0.032;
    phoneGroup.add(phoneTrim);

    // Side buttons
    const powerBtn = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.28, 0.04), chromeTrimMat);
    powerBtn.position.set(0.82, 0.42, 0);
    phoneGroup.add(powerBtn);

    const volBtn = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.48, 0.04), chromeTrimMat);
    volBtn.position.set(-0.82, 0.56, 0);
    phoneGroup.add(volBtn);

    // Display bezel backing
    const bezel = new THREE.Mesh(
      new THREE.PlaneGeometry(1.46, 3.12),
      new THREE.MeshStandardMaterial({ color: 0x050814, roughness: 0.18, metalness: 0.2 })
    );
    bezel.position.z = 0.092;
    phoneGroup.add(bezel);

    // Real uploaded Study Zone screenshot screen
    const screenshotTex = loadSafeTexture(assetUrl(BRAND_ASSETS.studyZoneScreenshot), renderer);
    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1.38, 3.0),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: screenshotTex,
        emissive: 0xffffff,
        emissiveMap: screenshotTex,
        emissiveIntensity: 0.26,
        roughness: 0.18,
        metalness: 0.05,
      })
    );
    screenMesh.position.z = 0.096;
    phoneGroup.add(screenMesh);

    // Subtle ear speaker pill notch
    const notch = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 0.01, 16),
      chromeTrimMat
    );
    notch.rotation.x = Math.PI / 2;
    notch.position.set(0, 1.44, 0.099);
    phoneGroup.add(notch);

    // Holographic edge halo behind phone
    const phoneGlowFrame = new THREE.Mesh(
      new THREE.TorusGeometry(1.42, 0.018, 12, 64),
      ringCyanMat
    );
    phoneGlowFrame.position.set(0, 0, -0.35);
    phoneGroup.add(phoneGlowFrame);

    // ------------------------------------------------------------------
    // 3. ORBITAL HOLOGRAPHIC RINGS & NEURAL PARTICLES
    // ------------------------------------------------------------------
    const orbitGroup = new THREE.Group();
    universeRoot.add(orbitGroup);

    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.022, 12, 96), ringCyanMat);
    ring1.rotation.set(Math.PI * 0.44, 0.2, 0.1);
    orbitGroup.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.55, 0.016, 12, 96), ringVioletMat);
    ring2.rotation.set(Math.PI * 0.34, -0.45, -0.15);
    orbitGroup.add(ring2);

    // Floating holographic knowledge tiles (small orbiting glass cards)
    const floatingCards: THREE.Mesh[] = [];
    const tileGeo = new THREE.BoxGeometry(0.42, 0.28, 0.03);
    const tileColors = [0x06b6d4, 0x3b82f6, 0x8b5cf6, 0xd946ef];
    for (let i = 0; i < 4; i++) {
      const tileMat = new THREE.MeshStandardMaterial({
        color: tileColors[i],
        emissive: tileColors[i],
        emissiveIntensity: 0.45,
        roughness: 0.22,
        metalness: 0.65,
        transparent: true,
        opacity: 0.78,
      });
      const tile = new THREE.Mesh(tileGeo, tileMat);
      const angle = (i / 4) * Math.PI * 2 + 0.5;
      tile.position.set(Math.cos(angle) * 3.1, Math.sin(angle * 1.4) * 1.25, Math.sin(angle) * 1.4);
      tile.userData = { angle, radius: 3.1, baseY: tile.position.y, speed: 0.24 + i * 0.04 };
      floatingCards.push(tile);
      orbitGroup.add(tile);
    }

    // Subtle cosmic nebula glow backdrop
    const nebCanvas = document.createElement('canvas');
    nebCanvas.width = 256;
    nebCanvas.height = 256;
    const nCtx = nebCanvas.getContext('2d');
    if (nCtx) {
      const grad = nCtx.createRadialGradient(128, 128, 10, 128, 128, 124);
      grad.addColorStop(0, 'rgba(124,58,237,0.34)');
      grad.addColorStop(0.45, 'rgba(6,182,212,0.16)');
      grad.addColorStop(1, 'rgba(4,7,18,0)');
      nCtx.fillStyle = grad;
      nCtx.fillRect(0, 0, 256, 256);
    }
    const nebTex = new THREE.CanvasTexture(nebCanvas);
    nebTex.colorSpace = THREE.SRGBColorSpace;
    const nebulaBackdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 11),
      new THREE.MeshBasicMaterial({ map: nebTex, transparent: true, depthWrite: false, opacity: 0.72 })
    );
    nebulaBackdrop.position.set(0, 0.2, -5.2);
    scene.add(nebulaBackdrop);

    // Central TEAMVB core disc nestled behind book & phone
    const coreDiscGroup = new THREE.Group();
    coreDiscGroup.position.set(0.18, 0.35, -1.6);
    const vbTex = loadSafeTexture(assetUrl(BRAND_ASSETS.teamvbLogo), renderer);
    const vbRim = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 0.12, 36),
      chassisMetalMat
    );
    vbRim.rotation.x = Math.PI / 2;
    coreDiscGroup.add(vbRim);
    const vbFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.86, 36),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        map: vbTex,
        emissive: 0xffffff,
        emissiveMap: vbTex,
        emissiveIntensity: 0.22,
        roughness: 0.28,
      })
    );
    vbFace.position.z = 0.07;
    coreDiscGroup.add(vbFace);
    const vbHalo = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.02, 10, 64), ringCyanMat);
    coreDiscGroup.add(vbHalo);
    universeRoot.add(coreDiscGroup);

    // Orbiting 3D Pencil
    const pencilGroup = new THREE.Group();
    const pencilShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 1.1, 6),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.45, metalness: 0.15, emissive: 0x78350f, emissiveIntensity: 0.2 })
    );
    const pencilTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.09, 0.28, 6),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.7 })
    );
    pencilTip.position.y = 0.69;
    const pencilLead = new THREE.Mesh(
      new THREE.ConeGeometry(0.032, 0.1, 6),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
    );
    pencilLead.position.y = 0.82;
    const pencilBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.094, 0.094, 0.12, 12),
      chromeTrimMat
    );
    pencilBand.position.y = -0.6;
    const pencilEraser = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, 0.14, 12),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.78 })
    );
    pencilEraser.position.y = -0.72;
    pencilGroup.add(pencilShaft, pencilTip, pencilLead, pencilBand, pencilEraser);
    pencilGroup.rotation.z = -0.65;
    orbitGroup.add(pencilGroup);

    // Orbiting 3D Atom Model
    const atomGroup = new THREE.Group();
    const atomNucleus = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x06b6d4, emissiveIntensity: 1.0, roughness: 0.2 })
    );
    atomGroup.add(atomNucleus);
    const atomRingGeo = new THREE.TorusGeometry(0.46, 0.014, 8, 48);
    for (let i = 0; i < 3; i++) {
      const aRing = new THREE.Mesh(atomRingGeo, i === 0 ? ringCyanMat : ringVioletMat);
      aRing.rotation.set(i * 1.04, i * 0.7, 0.3);
      atomGroup.add(aRing);
    }
    orbitGroup.add(atomGroup);

    // Orbiting glowing Kush AI Orb
    const aiOrbGroup = new THREE.Group();
    const aiOrbMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.32, 1),
      new THREE.MeshStandardMaterial({
        color: 0xc084fc,
        emissive: 0x7c3aed,
        emissiveIntensity: 1.0,
        roughness: 0.18,
        metalness: 0.55,
      })
    );
    const aiOrbRing = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.016, 8, 40), ringVioletMat);
    aiOrbRing.rotation.x = Math.PI * 0.38;
    aiOrbGroup.add(aiOrbMesh, aiOrbRing);
    orbitGroup.add(aiOrbGroup);

    // Instanced educational particle cloud (fewer on mobile for budget Android smoothness)
    const isMobile = isMobileViewport();
    const particleCount = isMobile ? 56 : 120;
    const moteGeo = new THREE.OctahedronGeometry(0.04, 0);
    const moteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.2,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.85,
    });
    const instancedParticles = new THREE.InstancedMesh(moteGeo, moteMat, particleCount);
    const dummy = new THREE.Object3D();
    const moteColor = new THREE.Color();
    const palette = [0x22d3ee, 0x60a5fa, 0xa78bfa, 0xf0abfc];
    const nodePositions: THREE.Vector3[] = [];

    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + Math.random() * 4.4;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = r * Math.sin(phi) * Math.cos(theta) * 1.1;
      const y = r * Math.cos(phi) * 0.62;
      const z = r * Math.sin(phi) * Math.sin(theta) * 0.62 - 0.8;

      const s = 0.55 + Math.random() * 0.8;
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(s);
      dummy.rotation.set(Math.random() * 3, Math.random() * 3, 0);
      dummy.updateMatrix();
      instancedParticles.setMatrixAt(i, dummy.matrix);

      moteColor.setHex(palette[i % palette.length]);
      instancedParticles.setColorAt(i, moteColor);
      if (i < 22) nodePositions.push(new THREE.Vector3(x, y, z));
    }
    instancedParticles.instanceMatrix.needsUpdate = true;
    if (instancedParticles.instanceColor) instancedParticles.instanceColor.needsUpdate = true;
    instancedParticles.computeBoundingSphere();
    scene.add(instancedParticles);

    // Subtle neural network connecting lines between nearest hero particles
    const linePoints: number[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 4.0) {
          linePoints.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
        }
      }
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePoints, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.24,
    });
    const neuralLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(neuralLines);

    // Soft contact ambient glow ring below assembly
    const groundGlowCanvas = document.createElement('canvas');
    groundGlowCanvas.width = 256;
    groundGlowCanvas.height = 256;
    const gCtx = groundGlowCanvas.getContext('2d');
    if (gCtx) {
      const grad = gCtx.createRadialGradient(128, 128, 6, 128, 128, 126);
      grad.addColorStop(0, 'rgba(6,182,212,0.22)');
      grad.addColorStop(0.5, 'rgba(124,58,237,0.09)');
      grad.addColorStop(1, 'rgba(4,7,18,0)');
      gCtx.fillStyle = grad;
      gCtx.fillRect(0, 0, 256, 256);
    }
    const glowTex = new THREE.CanvasTexture(groundGlowCanvas);
    glowTex.colorSpace = THREE.SRGBColorSpace;
    const groundGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 7.2),
      new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, depthWrite: false })
    );
    groundGlow.rotation.x = -Math.PI / 2;
    groundGlow.position.set(0.15, -2.35, -0.35);
    scene.add(groundGlow);

    // Pointer parallax state
    let pointerX = 0;
    let pointerY = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    let lastStageLabel = '';

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointerX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 1);
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    // Handle WebGL context lost gracefully
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setFallbackActive(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pacer = createFramePacer(renderer, isSoftwareGl);
    let lastTime = performance.now();
    let elapsed = 0;
    let stopped = false;

    const tick = () => {
      if (stopped) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (isVisible && isPageVisible) {
        elapsed += dt;
        const stage = computeHeroStage(scrollRef.current);

        if (stage.stageLabel !== lastStageLabel) {
          lastStageLabel = stage.stageLabel;
          onStageRef.current?.(stage.stageLabel);
        }

        // Smooth exponential damping reacting to pointer + scroll
        bookGroup.rotation.y = THREE.MathUtils.damp(
          bookGroup.rotation.y,
          stage.bookRotY + 0.1 + pointerX * 0.25 + Math.sin(elapsed * 0.45) * 0.08,
          4.2,
          dt
        );
        bookGroup.rotation.x = THREE.MathUtils.damp(
          bookGroup.rotation.x,
          stage.bookRotX + pointerY * 0.14,
          4.2,
          dt
        );
        bookGroup.position.y = THREE.MathUtils.damp(
          bookGroup.position.y,
          0.08 + Math.sin(elapsed * 0.9) * 0.12,
          3.5,
          dt
        );

        phoneGroup.position.z = THREE.MathUtils.damp(
          phoneGroup.position.z,
          stage.phoneOffsetZ,
          3.8,
          dt
        );
        phoneGroup.position.x = THREE.MathUtils.damp(
          phoneGroup.position.x,
          stage.phoneOffsetX - 0.38 + pointerX * 0.15,
          3.8,
          dt
        );
        phoneGroup.position.y = THREE.MathUtils.damp(
          phoneGroup.position.y,
          -0.16 + Math.cos(elapsed * 0.85) * 0.11,
          3.8,
          dt
        );
        phoneGroup.rotation.y = THREE.MathUtils.damp(
          phoneGroup.rotation.y,
          -0.32 + pointerX * 0.2,
          4.2,
          dt
        );

        // Orbit rings, TEAMVB core, pencil, atom, AI orb & knowledge tiles
        ring1.rotation.z += dt * 0.14;
        ring2.rotation.z -= dt * 0.1;
        coreDiscGroup.rotation.y = Math.sin(elapsed * 0.5) * 0.28;
        coreDiscGroup.position.y = 0.35 + Math.sin(elapsed * 0.7) * 0.08;
        vbHalo.rotation.z += dt * 0.4;

        const pA = elapsed * 0.26 + 0.4;
        pencilGroup.position.set(Math.cos(pA) * 3.15, 1.35 + Math.sin(elapsed * 1.1) * 0.2, Math.sin(pA) * 1.1);
        pencilGroup.rotation.y = elapsed * 0.65;

        const atA = elapsed * 0.22 + 2.4;
        atomGroup.position.set(Math.cos(atA) * 3.05, -0.85 + Math.cos(elapsed * 1.2) * 0.2, Math.sin(atA) * 1.25);
        atomGroup.rotation.y += dt * 0.9;
        atomGroup.rotation.x += dt * 0.4;

        const orbA = elapsed * 0.29 + 4.3;
        aiOrbGroup.position.set(Math.cos(orbA) * 2.8, 0.95 + Math.sin(elapsed * 1.4) * 0.18, Math.sin(orbA) * 1.35);
        aiOrbMesh.rotation.y += dt * 0.85;
        aiOrbRing.rotation.z -= dt * 0.7;

        for (const tile of floatingCards) {
          const ud = tile.userData;
          const a = ud.angle + elapsed * ud.speed;
          tile.position.set(
            Math.cos(a) * ud.radius,
            ud.baseY + Math.sin(elapsed * 1.1 + ud.angle) * 0.2,
            Math.sin(a) * 1.35
          );
          tile.rotation.y = -a * 0.5;
        }

        instancedParticles.rotation.y += dt * 0.032;
        neuralLines.rotation.y = instancedParticles.rotation.y;

        // Lighting color shift across Study Zone -> Kush AI -> Kush AI Studio
        if (stage.accentHueMix < 0.5) {
          _workingColor.lerpColors(_targetColorA, _targetColorB, stage.accentHueMix * 2);
        } else {
          _workingColor.lerpColors(_targetColorB, _targetColorC, (stage.accentHueMix - 0.5) * 2);
        }
        cyanRim.color.copy(_workingColor);
        ringCyanMat.emissive.copy(_workingColor);
        lineMat.color.copy(_workingColor);

        // Subtle camera look parallax & scroll zoom-in
        _vec3.set(
          0.18 + pointerX * 0.32,
          0.35 - pointerY * 0.2,
          9.6 - scrollRef.current * 1.45
        );
        camera.position.lerp(_vec3, 1 - Math.exp(-3.2 * dt));
        camera.lookAt(0.15, -0.05, 0);

        renderer.render(scene, camera);
      }

      pacer.scheduleNext(tick);
    };

    // Draw first frame promptly
    renderer.render(scene, camera);
    pacer.scheduleNext(tick);

    return () => {
      stopped = true;
      pacer.dispose();
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      disposeSceneResources(scene, renderer, envTarget);
    };
  }, [force2D]);

  if (fallbackActive) {
    return (
      <div
        data-testid="hero-2d-fallback"
        className="w-full h-full flex items-center justify-center relative overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative flex items-center justify-center gap-6 animate-orbit-float px-6">
          <div className="w-36 h-48 sm:w-44 sm:h-56 rounded-2xl bg-gradient-to-br from-[#0d1734] via-[#101e47] to-[#090f24] border border-cyan-400/35 shadow-2xl shadow-cyan-500/20 flex flex-col items-center justify-center p-4">
            <img
              src={assetUrl(BRAND_ASSETS.studyZoneLogo)}
              alt=""
              className="w-20 h-20 rounded-2xl object-contain"
              referrerPolicy="no-referrer"
            />
            <span className="mt-3 text-xs font-medium text-cyan-200 tracking-wide">
              Study Zone
            </span>
          </div>
          <div className="w-32 sm:w-40 rounded-[24px] p-1.5 bg-gradient-to-b from-slate-600/60 to-slate-900 border border-white/20 shadow-2xl shadow-violet-500/20 rotate-3">
            <img
              src={assetUrl(BRAND_ASSETS.studyZoneScreenshot)}
              alt=""
              className="w-full rounded-[18px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="hero-3d-canvas"
      className="w-full h-full relative"
      aria-label="Interactive 3D scene showing the floating Study Zone digital book and smartphone"
    />
  );
}
