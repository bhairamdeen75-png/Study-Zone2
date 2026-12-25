import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ECOSYSTEM_NODES, EcosystemNode, assetUrl } from '../data/brand';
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

interface EcosystemCanvasProps {
  activeNodeId: EcosystemNode['id'];
  onSelectNode: (id: EcosystemNode['id']) => void;
  force2D?: boolean;
  controlsState?: SceneControlState;
}

const NODE_POSITIONS: Record<EcosystemNode['id'], [number, number, number]> = {
  teamvb: [0, 0.12, 0],
  'study-zone': [-2.65, 0.55, 0.25],
  'kush-ai': [0, 2.15, -0.45],
  'kush-ai-studio': [2.65, 0.08, 0.25],
};

const _camTarget = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _pulsePos = new THREE.Vector3();
const _raycaster = new THREE.Raycaster();
const _pointer = new THREE.Vector2();

export function EcosystemCanvas({
  activeNodeId,
  onSelectNode,
  force2D = false,
  controlsState,
}: EcosystemCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIdRef = useRef<EcosystemNode['id']>(activeNodeId);
  const onSelectRef = useRef(onSelectNode);
  const controlsRef = useRef<ReturnType<typeof createSceneOrbitControls> | null>(null);
  const followFocusRef = useRef(true);
  const interactiveRef = useRef(controlsState?.interactive ?? false);
  const autoRotateRef = useRef(controlsState?.autoRotate ?? false);
  const [fallbackActive, setFallbackActive] = useState(force2D);

  activeIdRef.current = activeNodeId;
  onSelectRef.current = onSelectNode;
  interactiveRef.current = controlsState?.interactive ?? false;
  autoRotateRef.current = controlsState?.autoRotate ?? false;

  useEffect(() => {
    followFocusRef.current = true;
  }, [activeNodeId]);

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
      followFocusRef.current = true;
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
      50
    );
    camera.position.set(0, 0.9, 9.4);

    const controls = createSceneOrbitControls(camera, renderer.domElement, {
      target: [0, 0.72, 0],
      minDistance: 4.2,
      maxDistance: 16,
      autoRotateSpeed: 0.7,
    });
    const isFine = window.matchMedia('(pointer: fine)').matches;
    controls.enabled = interactiveRef.current || isFine;
    controls.autoRotate = autoRotateRef.current;
    renderer.domElement.style.touchAction = interactiveRef.current ? 'none' : 'pan-y';
    controls.addEventListener('start', () => {
      followFocusRef.current = false;
    });
    controlsRef.current = controls;

    scene.add(new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.78));
    const key = new THREE.DirectionalLight(0xfff1dc, 1.85);
    key.position.set(4, 6, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x06b6d4, 14, 18);
    rim.position.set(-4, 2, 2);
    scene.add(rim);
    const magRim = new THREE.PointLight(0xd946ef, 12, 18);
    magRim.position.set(4, 1, 2);
    scene.add(magRim);

    const metallicMat = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.92,
      roughness: 0.24,
      clearcoat: 0.5,
    });

    const interactables: THREE.Object3D[] = [];
    const nodeGroups = new Map<EcosystemNode['id'], THREE.Group>();
    const ringMeshes = new Map<EcosystemNode['id'], THREE.Mesh>();
    const conduitPulses: Array<{ mesh: THREE.Mesh; curve: THREE.CatmullRomCurve3; offset: number }> = [];

    for (const node of ECOSYSTEM_NODES) {
      const group = new THREE.Group();
      const [px, py, pz] = NODE_POSITIONS[node.id];
      group.position.set(px, py, pz);
      const isCore = node.id === 'teamvb';
      const radius = isCore ? 0.95 : 0.68;

      // Primary chassis disc
      const chassis = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius * 1.04, 0.22, 32),
        metallicMat
      );
      chassis.rotation.x = Math.PI / 2;
      group.add(chassis);

      // Accent outer torus halo
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(radius + 0.14, isCore ? 0.045 : 0.032, 12, 48),
        new THREE.MeshStandardMaterial({
          color: node.color,
          emissive: node.color,
          emissiveIntensity: isCore ? 1.0 : 0.72,
          roughness: 0.25,
          metalness: 0.55,
        })
      );
      group.add(halo);
      ringMeshes.set(node.id, halo);

      // Outer secondary gimbal ring on core
      if (isCore) {
        const gimbal = new THREE.Mesh(
          new THREE.TorusGeometry(1.36, 0.022, 10, 64),
          new THREE.MeshStandardMaterial({
            color: 0xd946ef,
            emissive: 0xd946ef,
            emissiveIntensity: 0.6,
            metalness: 0.7,
            roughness: 0.25,
          })
        );
        gimbal.rotation.x = Math.PI * 0.35;
        group.add(gimbal);
      }

      // Real uploaded logo texture face
      const faceMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.28,
        metalness: 0.08,
        emissive: 0xffffff,
        emissiveIntensity: 0.24,
      });
      const logoTex = loadSafeTexture(assetUrl(node.logo), renderer, () => {
        faceMat.needsUpdate = true;
        if (!stopped && isVisible) {
          renderer.render(scene, camera);
        }
      });
      faceMat.map = logoTex;
      faceMat.emissiveMap = logoTex;
      const face = new THREE.Mesh(
        new THREE.CircleGeometry(radius * 0.86, 32),
        faceMat
      );
      face.position.z = 0.12;
      group.add(face);

      // Raycast hit proxy
      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(radius + 0.28, 12, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.userData = { nodeId: node.id };
      group.add(hitMesh);
      interactables.push(hitMesh);

      nodeGroups.set(node.id, group);
      scene.add(group);

      // Conduit connecting each product node to central TEAMVB core
      if (!isCore) {
        const curve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0.12, -0.08),
          new THREE.Vector3(px * 0.5, (py + 0.12) * 0.5 + 0.28, pz * 0.5 - 0.12),
          new THREE.Vector3(px, py, pz - 0.08),
        ]);
        const conduit = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 24, 0.032, 8, false),
          new THREE.MeshStandardMaterial({
            color: node.color,
            emissive: node.color,
            emissiveIntensity: 0.78,
            transparent: true,
            opacity: 0.85,
            roughness: 0.25,
          })
        );
        scene.add(conduit);

        // Animated energy pulse traveling along conduit
        const pulse = new THREE.Mesh(
          new THREE.SphereGeometry(0.085, 12, 12),
          new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        scene.add(pulse);
        conduitPulses.push({
          mesh: pulse,
          curve,
          offset: conduitPulses.length * 0.33,
        });
      }
    }

    // Starfield orbit disc
    const starCount = 60;
    const starGeo = new THREE.OctahedronGeometry(0.035, 0);
    const starMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
    const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < starCount; i++) {
      const a = (i / starCount) * Math.PI * 2;
      const rad = 3.6 + (i % 5) * 0.55;
      dummy.position.set(Math.cos(a) * rad, Math.sin(a * 2.1) * 1.6, Math.sin(a) * 2.2 - 1.5);
      dummy.scale.setScalar(0.5 + (i % 3) * 0.35);
      dummy.updateMatrix();
      stars.setMatrixAt(i, dummy.matrix);
    }
    stars.instanceMatrix.needsUpdate = true;
    stars.computeBoundingSphere();
    scene.add(stars);

    const onClick = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(interactables, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.nodeId as EcosystemNode['id'];
        if (id) onSelectRef.current(id);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointer, camera);
      const hits = _raycaster.intersectObjects(interactables, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'default';
    };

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

    renderer.domElement.addEventListener('pointerdown', onClick);
    renderer.domElement.addEventListener('pointermove', onPointerMove, { passive: true });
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
        const activeId = activeIdRef.current;
        const focusPos = NODE_POSITIONS[activeId];

        for (const [id, group] of nodeGroups.entries()) {
          const base = NODE_POSITIONS[id];
          const isSelected = id === activeId;
          group.position.y = base[1] + Math.sin(elapsed * 1.15 + base[0]) * 0.1;
          const targetScale = isSelected ? 1.16 : 0.96;
          const nextS = THREE.MathUtils.damp(group.scale.x, targetScale, 5.2, dt);
          group.scale.setScalar(nextS);
          const ring = ringMeshes.get(id);
          if (ring) {
            ring.rotation.z += dt * (isSelected ? 0.65 : 0.22);
          }
        }

        if (followFocusRef.current) {
          _lookTarget.set(
            focusPos[0] * 0.48,
            activeId === 'teamvb' ? 0.72 : focusPos[1] * 0.85,
            focusPos[2] * 0.4
          );
          _camTarget.set(
            focusPos[0] * 0.55,
            activeId === 'teamvb' ? 0.9 : focusPos[1] * 0.85 + 0.18,
            activeId === 'teamvb' ? 9.4 : 6.8
          );
          camera.position.lerp(_camTarget, 1 - Math.exp(-3.4 * dt));
          controls.target.lerp(_lookTarget, 1 - Math.exp(-3.4 * dt));
          if (camera.position.distanceTo(_camTarget) < 0.04) {
            followFocusRef.current = false;
          }
        }
        controls.update();
        stars.rotation.y += dt * 0.025;

        for (let i = 0; i < conduitPulses.length; i++) {
          const pulse = conduitPulses[i];
          const t = (elapsed * 0.36 + pulse.offset) % 1;
          pulse.curve.getPointAt(t, _pulsePos);
          pulse.mesh.position.copy(_pulsePos);
          const s = 0.72 + Math.sin(t * Math.PI) * 0.55;
          pulse.mesh.scale.setScalar(s);
        }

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
      renderer.domElement.removeEventListener('pointerdown', onClick);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposeSceneResources(scene, renderer, envTarget);
    };
  }, [force2D]);

  if (fallbackActive) {
    return (
      <div
        data-testid="ecosystem-2d-fallback"
        className="w-full h-full flex items-center justify-center p-6"
      >
        <div className="flex flex-wrap items-center justify-center gap-6">
          {ECOSYSTEM_NODES.map((node) => {
            const active = node.id === activeNodeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelectNode(node.id)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-transform cursor-pointer ${
                  active
                    ? 'scale-105 bg-white/10 border border-cyan-400/60'
                    : 'bg-white/5 border border-white/10 hover:border-white/25'
                }`}
              >
                <img
                  src={assetUrl(node.logo)}
                  alt={node.name}
                  className="w-16 h-16 rounded-2xl object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="text-sm font-medium text-white">{node.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-testid="ecosystem-3d-canvas"
      className="w-full h-full"
      aria-label="Interactive 3D TEAMVB product ecosystem map"
    />
  );
}
