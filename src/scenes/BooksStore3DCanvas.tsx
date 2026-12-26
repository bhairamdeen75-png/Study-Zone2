import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  SceneControlState,
  attachRoomEnvironment,
  createFramePacer,
  createPageEdgeTexture,
  createRoundedRectShape,
  createSceneOrbitControls,
  createStudioRenderer,
  detectSoftwareGl,
  disposeSceneResources,
  isWebGLAvailable,
} from '../utils/webgl';

interface BooksStore3DCanvasProps {
  force2D?: boolean;
  controlsState?: SceneControlState;
}

const DEFAULT_CAM_POS = new THREE.Vector3(0.2, 0.85, 6.4);
const DEFAULT_TARGET = new THREE.Vector3(0, 0.15, 0);

function createBookCoverTexture(title: string, subtitle: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 700;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const bg = ctx.createLinearGradient(0, 0, 512, 700);
    bg.addColorStop(0, '#0f172a');
    bg.addColorStop(1, '#050816');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 700);

    // Subtle accent band
    const glow = ctx.createRadialGradient(256, 220, 40, 256, 220, 280);
    glow.addColorStop(0, `${accentHex}55`);
    glow.addColorStop(1, 'rgba(5,8,22,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, 512, 700);

    // Inner frame border
    ctx.strokeStyle = `${accentHex}88`;
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 440, 628);

    // Header badge
    ctx.fillStyle = accentHex;
    ctx.font = '600 24px system-ui, sans-serif';
    ctx.fillText('STUDY ZONE', 64, 110);

    // Main title (wrapped cleanly)
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 54px system-ui, sans-serif';
    const words = title.split(' ');
    let y = 260;
    for (const w of words) {
      ctx.fillText(w, 64, y);
      y += 66;
    }

    // Subtitle
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '400 26px system-ui, sans-serif';
    ctx.fillText(subtitle, 64, 520);

    // Bottom disclaimer
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(64, 560, 384, 2);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 16px system-ui, sans-serif';
    ctx.fillText('CONCEPT SHOWCASE', 64, 608);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createReaderPageTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 620;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0b1124';
    ctx.fillRect(0, 0, 480, 620);

    ctx.fillStyle = '#06b6d4';
    ctx.font = '600 20px system-ui, sans-serif';
    ctx.fillText('Built-in PDF Reader', 36, 56);

    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect(36, 76, 408, 2);

    ctx.fillStyle = '#ffffff';
    ctx.font = '600 26px system-ui, sans-serif';
    ctx.fillText('Smooth In-App Reading', 36, 126);

    // Clean document line blocks
    for (let i = 0; i < 9; i++) {
      const y = 166 + i * 32;
      const w = i % 3 === 2 ? 260 : 390;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(148,163,184,0.42)' : 'rgba(148,163,184,0.24)';
      ctx.beginPath();
      ctx.roundRect(36, y, w, 12, 6);
      ctx.fill();
    }

    // Bottom page navigation bar
    ctx.fillStyle = 'rgba(6,182,212,0.16)';
    ctx.beginPath();
    ctx.roundRect(36, 504, 408, 66, 14);
    ctx.fill();
    ctx.fillStyle = '#67e8f9';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText('Zoom · Page Jump · Resume Reading', 64, 544);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function BooksStore3DCanvas({
  force2D = false,
  controlsState,
}: BooksStore3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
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
      40,
      Math.max(container.clientWidth, 1) / Math.max(container.clientHeight, 1),
      0.1,
      40
    );
    camera.position.copy(DEFAULT_CAM_POS);

    const controls = createSceneOrbitControls(camera, renderer.domElement, {
      target: [DEFAULT_TARGET.x, DEFAULT_TARGET.y, DEFAULT_TARGET.z],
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

    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.85));
    const key = new THREE.DirectionalLight(0xfff1dc, 1.9);
    key.position.set(4, 6, 5);
    scene.add(key);
    const cyan = new THREE.PointLight(0x06b6d4, 14, 16);
    cyan.position.set(-4, 1.5, 2.5);
    scene.add(cyan);
    const mag = new THREE.PointLight(0xa855f7, 13, 16);
    mag.position.set(4, 1, 2.5);
    scene.add(mag);

    const pageEdgeTex = createPageEdgeTexture();
    const showcaseGroup = new THREE.Group();
    scene.add(showcaseGroup);

    const makeBook = (
      title: string,
      subtitle: string,
      accentHex: string,
      spineColor: number
    ) => {
      const book = new THREE.Group();
      const coverMat = new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        metalness: 0.45,
        roughness: 0.3,
        clearcoat: 0.5,
      });
      const spineMat = new THREE.MeshStandardMaterial({
        color: spineColor,
        metalness: 0.65,
        roughness: 0.25,
        emissive: spineColor,
        emissiveIntensity: 0.25,
      });
      const pageMat = new THREE.MeshStandardMaterial({
        map: pageEdgeTex,
        roughness: 0.72,
      });
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.52, 2.12, 0.32),
        [pageMat, spineMat, pageMat, pageMat, coverMat, coverMat]
      );
      book.add(body);

      const coverFace = new THREE.Mesh(
        new THREE.PlaneGeometry(1.44, 2.04),
        new THREE.MeshStandardMaterial({
          map: createBookCoverTexture(title, subtitle, accentHex),
          roughness: 0.28,
          metalness: 0.1,
        })
      );
      coverFace.position.z = 0.165;
      book.add(coverFace);

      return book;
    };

    const bookLeft = makeBook('Notes & Guides', 'Structured Chapters', '#06b6d4', 0x0891b2);
    bookLeft.position.set(-1.68, -0.05, -0.35);
    bookLeft.rotation.set(0.05, 0.34, 0.08);
    showcaseGroup.add(bookLeft);

    const bookCenter = makeBook('Study Modules', 'Offline Ready PDFs', '#8b5cf6', 0x7c3aed);
    bookCenter.position.set(0, 0.18, 0.32);
    bookCenter.rotation.set(-0.04, -0.08, -0.02);
    showcaseGroup.add(bookCenter);

    // Animated opening cover & flipping page overlay on center book
    const coverHinge = new THREE.Group();
    coverHinge.position.set(-0.76, 0, 0.17);
    const hingeCoverMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e1b4b,
      metalness: 0.55,
      roughness: 0.25,
      clearcoat: 0.6,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.28,
    });
    const hingeCover = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.08, 0.035), hingeCoverMat);
    hingeCover.position.set(0.75, 0, 0.02);
    coverHinge.add(hingeCover);
    bookCenter.add(coverHinge);

    const flipPageMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.22,
      roughness: 0.55,
      side: THREE.DoubleSide,
    });
    const flipPageA = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.94), flipPageMat);
    const pageHingeA = new THREE.Group();
    pageHingeA.position.set(-0.7, 0, 0.18);
    flipPageA.position.set(0.69, 0, 0);
    pageHingeA.add(flipPageA);
    bookCenter.add(pageHingeA);

    const flipPageB = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 1.94), flipPageMat);
    const pageHingeB = new THREE.Group();
    pageHingeB.position.set(-0.7, 0, 0.175);
    flipPageB.position.set(0.69, 0, 0);
    pageHingeB.add(flipPageB);
    bookCenter.add(pageHingeB);

    const bookRight = makeBook('Test Series', 'Exam Practice Sets', '#d946ef', 0xc026d3);
    bookRight.position.set(1.72, -0.08, -0.3);
    bookRight.rotation.set(0.04, -0.32, -0.08);
    showcaseGroup.add(bookRight);

    // Floating built-in PDF Reader slate behind-right
    const tablet = new THREE.Group();
    const slateBody = new THREE.Mesh(
      new THREE.ExtrudeGeometry(createRoundedRectShape(1.58, 2.04, 0.16), {
        depth: 0.06,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 2,
      }),
      new THREE.MeshPhysicalMaterial({ color: 0x1e293b, metalness: 0.88, roughness: 0.22 })
    );
    tablet.add(slateBody);
    const readerTex = createReaderPageTexture();
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.42, 1.88),
      new THREE.MeshStandardMaterial({
        map: readerTex,
        emissive: 0xffffff,
        emissiveMap: readerTex,
        emissiveIntensity: 0.15,
        roughness: 0.2,
      })
    );
    screen.position.z = 0.085;
    tablet.add(screen);
    tablet.position.set(0.85, 0.55, -1.25);
    tablet.rotation.y = -0.22;
    showcaseGroup.add(tablet);

    // Base glow ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.018, 12, 72),
      new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.45,
      })
    );
    ring.rotation.x = Math.PI * 0.46;
    ring.position.y = -1.25;
    showcaseGroup.add(ring);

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
        if (resetAnimRef.current) {
          camera.position.lerp(DEFAULT_CAM_POS, 1 - Math.exp(-6 * dt));
          controls.target.lerp(DEFAULT_TARGET, 1 - Math.exp(-6 * dt));
          if (camera.position.distanceTo(DEFAULT_CAM_POS) < 0.03) {
            camera.position.copy(DEFAULT_CAM_POS);
            controls.target.copy(DEFAULT_TARGET);
            resetAnimRef.current = false;
          }
        }
        bookLeft.position.y = -0.05 + Math.sin(elapsed * 1.05) * 0.08;
        bookCenter.position.y = 0.18 + Math.cos(elapsed * 0.95) * 0.1;
        bookRight.position.y = -0.08 + Math.sin(elapsed * 1.1 + 1.4) * 0.08;
        tablet.position.y = 0.55 + Math.cos(elapsed * 0.8 + 0.5) * 0.07;

        // Gentle opening cover & staggered page flip animation
        const openCycle = (Math.sin(elapsed * 0.65 - 0.8) + 1) * 0.5;
        coverHinge.rotation.y = -0.15 - openCycle * 1.85;
        const flipA = (elapsed * 0.42) % 1;
        const flipB = (elapsed * 0.42 + 0.5) % 1;
        pageHingeA.rotation.y = -THREE.MathUtils.smoothstep(flipA, 0.15, 0.85) * 2.15;
        pageHingeB.rotation.y = -THREE.MathUtils.smoothstep(flipB, 0.15, 0.85) * 2.05;
        pageHingeA.visible = openCycle > 0.22;
        pageHingeB.visible = openCycle > 0.22;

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
      <div className="w-full h-full flex items-center justify-center p-6 text-center">
        <div className="rounded-2xl border border-cyan-400/30 bg-[#091126] p-6 max-w-sm">
          <p className="text-xs font-medium text-cyan-300">Books Store Showcase</p>
          <p className="mt-2 text-sm text-slate-300">
            Notes &amp; Guides, Study Modules, and Test Series with offline downloads and built-in PDF reader.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="books-store-3d-canvas"
      className="w-full h-full"
      aria-label="Interactive 3D Books Store showcase"
    />
  );
}
