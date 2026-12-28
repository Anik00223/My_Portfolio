"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface BodyRegion {
  id: string;
  label: string;
  note: string;
  position: [number, number, number];
}

export const BODY_REGIONS: BodyRegion[] = [
  {
    id: "neuro",
    label: "Head & Cognitive",
    note: "Conceptual voice-guided symptom inquiry entry point (UI prototype only).",
    position: [0, 1.56, 0.25],
  },
  {
    id: "thorax",
    label: "Chest & Cardiac",
    note: "Interactive spatial marker illustrating 3D anatomical navigation concept.",
    position: [0.06, 0.86, 0.34],
  },
  {
    id: "abdomen",
    label: "Abdominal Region",
    note: "Placeholder anatomical focus zone for multilingual intake workflows.",
    position: [-0.04, 0.3, 0.3],
  },
  {
    id: "limbs",
    label: "Mobility & Limbs",
    note: "Visualizes body-region selection instead of text-only forms.",
    position: [0.58, 0.42, 0.14],
  },
];

interface JeevanBody3DProps {
  activeRegionId: string;
  onSelectRegion: (id: string) => void;
}

/**
 * Procedural translucent 3D human body representation rendered with Three.js.
 * Pure architectural concept illustration — not a clinical diagnostic model.
 */
export function JeevanBody3D({
  activeRegionId,
  onSelectRegion,
}: JeevanBody3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(activeRegionId);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    activeRef.current = activeRegionId;
  }, [activeRegionId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      const id = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(id);
    }

    const w = container.clientWidth || 380;
    const h = container.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    scene.add(new THREE.AmbientLight(0xd9e6ff, 0.55));
    const key = new THREE.DirectionalLight(0x6b93ff, 2.2);
    key.position.set(4, 5, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x7c6cf0, 1.5);
    rim.position.set(-4, -1, 3);
    scene.add(rim);

    const body = new THREE.Group();
    body.position.y = -0.1;
    scene.add(body);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x203566,
      metalness: 0.25,
      roughness: 0.32,
      transparent: true,
      opacity: 0.42,
      emissive: 0x0d1b44,
      emissiveIntensity: 0.55,
    });

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x6b93ff,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });

    const addPart = (
      geo: THREE.BufferGeometry,
      pos: [number, number, number],
      rot: [number, number, number] = [0, 0, 0]
    ) => {
      const m = new THREE.Mesh(geo, glassMat);
      m.position.set(...pos);
      m.rotation.set(...rot);
      const wire = new THREE.Mesh(geo, wireMat);
      wire.position.set(...pos);
      wire.rotation.set(...rot);
      body.add(m, wire);
    };

    // Sculpted minimalist human silhouette
    addPart(new THREE.SphereGeometry(0.28, 22, 22), [0, 1.56, 0]); // Head
    addPart(new THREE.CylinderGeometry(0.095, 0.115, 0.22, 16), [0, 1.24, 0]); // Neck
    addPart(new THREE.CapsuleGeometry(0.32, 0.58, 12, 20), [0, 0.72, 0]); // Ribcage / Upper torso
    addPart(new THREE.CylinderGeometry(0.24, 0.26, 0.42, 18), [0, 0.22, 0]); // Abdomen / Pelvis

    // Shoulders & Arms
    addPart(new THREE.CapsuleGeometry(0.085, 0.56, 8, 12), [-0.46, 0.76, 0], [0, 0, -0.18]);
    addPart(new THREE.CapsuleGeometry(0.072, 0.5, 8, 12), [-0.56, 0.16, 0.04], [0.06, 0, -0.06]);
    addPart(new THREE.CapsuleGeometry(0.085, 0.56, 8, 12), [0.46, 0.76, 0], [0, 0, 0.18]);
    addPart(new THREE.CapsuleGeometry(0.072, 0.5, 8, 12), [0.56, 0.16, 0.04], [0.06, 0, 0.06]);

    // Legs
    addPart(new THREE.CapsuleGeometry(0.115, 0.72, 8, 14), [-0.17, -0.52, 0]);
    addPart(new THREE.CapsuleGeometry(0.09, 0.68, 8, 14), [-0.18, -1.32, 0]);
    addPart(new THREE.CapsuleGeometry(0.115, 0.72, 8, 14), [0.17, -0.52, 0]);
    addPart(new THREE.CapsuleGeometry(0.09, 0.68, 8, 14), [0.18, -1.32, 0]);

    // Fine axial spine line
    const spineGeo = new THREE.CylinderGeometry(0.015, 0.015, 2.7, 8);
    const spine = new THREE.Mesh(
      spineGeo,
      new THREE.MeshBasicMaterial({
        color: 0x7c6cf0,
        transparent: true,
        opacity: 0.45,
      })
    );
    spine.position.set(0, 0.25, -0.06);
    body.add(spine);

    // Scanner platform rings
    const scanRingMat = new THREE.MeshBasicMaterial({
      color: 0x3b6dff,
      transparent: true,
      opacity: 0.35,
    });
    const scanRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.88, 0.009, 10, 96),
      scanRingMat
    );
    scanRing.rotation.x = Math.PI / 2;
    body.add(scanRing);

    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.12, 0.012, 10, 96),
      new THREE.MeshBasicMaterial({
        color: 0x6b93ff,
        transparent: true,
        opacity: 0.24,
      })
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = -1.78;
    body.add(baseRing);

    // Region beacon spheres
    const beacons = BODY_REGIONS.map((region) => {
      const mat = new THREE.MeshBasicMaterial({
        color: region.id === activeRef.current ? 0x4ce0b0 : 0x6b93ff,
        transparent: true,
        opacity: 0.95,
      });
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), mat);
      sphere.position.set(...region.position);
      sphere.userData = { regionId: region.id };

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.14, 0.008, 8, 36),
        new THREE.MeshBasicMaterial({
          color: 0x6b93ff,
          transparent: true,
          opacity: 0.55,
        })
      );
      halo.position.set(...region.position);
      body.add(sphere, halo);
      return { id: region.id, sphere, halo, mat };
    });

    // Pointer drag orbit
    let isDragging = false;
    let lastX = 0;
    let dragRotY = 0.22;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      dragRotY += dx * 0.012;
    };
    const onPointerUp = () => {
      isDragging = false;
    };
    const onClick = (e: MouseEvent) => {
      const rect = renderer!.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(beacons.map((b) => b.sphere));
      if (hits.length > 0) {
        const rid = hits[0].object.userData.regionId as string;
        onSelectRegion(rid);
      }
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("click", onClick);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nw = entry.contentRect.width;
        const nh = entry.contentRect.height;
        if (nw > 0 && nh > 0 && renderer) {
          camera.aspect = nw / nh;
          camera.updateProjectionMatrix();
          renderer.setSize(nw, nh);
        }
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      if (!reduced && !isDragging) {
        dragRotY += 0.0028;
      }
      body.rotation.y = THREE.MathUtils.lerp(body.rotation.y, dragRotY, 0.12);
      scanRing.position.y = Math.sin(t * 0.9) * 1.45;

      for (const b of beacons) {
        const active = b.id === activeRef.current;
        b.mat.color.setHex(active ? 0x4ce0b0 : 0x6b93ff);
        const s = active ? 1.35 + Math.sin(t * 4) * 0.16 : 0.9;
        b.sphere.scale.setScalar(s);
        b.halo.scale.setScalar(active ? 1.45 + Math.sin(t * 3) * 0.2 : 0.85);
        b.halo.lookAt(camera.position);
      }

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("click", onClick);
      resizeObserver.disconnect();
      if (renderer) {
        renderer.dispose();
        if (dom.parentNode === container) container.removeChild(dom);
      }
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          const m = obj.material;
          if (Array.isArray(m)) m.forEach((mat) => mat.dispose());
          else m?.dispose();
        }
      });
    };
  }, [onSelectRegion]);

  if (fallback) {
    return (
      <div className="flex h-full min-h-[360px] items-center justify-center rounded-2xl border border-white/10 bg-[#0A0E18]">
        <svg viewBox="0 0 180 300" className="h-72 w-auto" aria-label="Anatomical wireframe fallback">
          <circle cx="90" cy="40" r="18" fill="none" stroke="#6B93FF" strokeWidth="1.5" />
          <rect x="64" y="66" width="52" height="92" rx="22" fill="rgba(59,109,255,0.12)" stroke="#6B93FF" strokeWidth="1.5" />
          <line x1="64" y1="80" x2="36" y2="164" stroke="#6B93FF" strokeWidth="10" strokeLinecap="round" opacity="0.5" />
          <line x1="116" y1="80" x2="144" y2="164" stroke="#6B93FF" strokeWidth="10" strokeLinecap="round" opacity="0.5" />
          <line x1="76" y1="158" x2="72" y2="265" stroke="#6B93FF" strokeWidth="13" strokeLinecap="round" opacity="0.5" />
          <line x1="104" y1="158" x2="108" y2="265" stroke="#6B93FF" strokeWidth="13" strokeLinecap="round" opacity="0.5" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-[380px] w-full sm:h-[440px]"
      role="img"
      aria-label="Interactive 3D anatomical concept representation for JeevanAI. Drag to rotate or click glowing beacons."
    />
  );
}
