"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroScene3DProps {
  mode: "neural" | "monogram";
  className?: string;
}

/**
 * Procedural Three.js sculptural backdrop & 3D AD monogram.
 * - "neural": Orbiting neural lattice & concentric telemetry rings framing Anik's real portrait.
 * - "monogram": Sculpted architectural 3D "AD" monogram rendered with beveled extruded meshes.
 * Falls back gracefully to an SVG visual if WebGL is unavailable or disabled.
 */
export function HeroScene3D({ mode, className = "" }: HeroScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef(mode);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      const id = requestAnimationFrame(() => setFallback(true));
      return () => cancelAnimationFrame(id);
    }

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    // Lighting — restrained editorial cobalt + iris + cool rim
    const ambient = new THREE.AmbientLight(0xdce6ff, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x6b93ff, 2.2);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8878ff, 1.8);
    rimLight.position.set(-5, -2, 3);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    // ---------- GROUP 1: Neural orbital lattice ----------
    const neuralGroup = new THREE.Group();
    root.add(neuralGroup);

    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x3b6dff,
      transparent: true,
      opacity: 0.32,
    });
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x7c6cf0,
      transparent: true,
      opacity: 0.24,
    });

    const ringA = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.008, 12, 128),
      ringMat1
    );
    ringA.rotation.set(1.15, 0.42, 0.1);
    neuralGroup.add(ringA);

    const ringB = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.006, 12, 128),
      ringMat2
    );
    ringB.rotation.set(-0.68, 0.85, 0.4);
    neuralGroup.add(ringB);

    const icosaGeo = new THREE.IcosahedronGeometry(2.15, 1);
    const wireGeo = new THREE.WireframeGeometry(icosaGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x6b93ff,
      transparent: true,
      opacity: 0.14,
    });
    const neuralWire = new THREE.LineSegments(wireGeo, wireMat);
    neuralGroup.add(neuralWire);

    // Subtle floating synaptic nodes
    const nodeCount = 78;
    const positions = new Float32Array(nodeCount * 3);
    const colors = new Float32Array(nodeCount * 3);
    const cCobalt = new THREE.Color(0x4c82ff);
    const cIris = new THREE.Color(0x9b8dff);
    const cPaper = new THREE.Color(0xf3f1ec);

    for (let i = 0; i < nodeCount; i++) {
      // Deterministic Fibonacci-like shell so SSR/hydration looks sculptural every time
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.05 + (i % 5) * 0.26;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.92;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);

      const pick = i % 3 === 0 ? cCobalt : i % 3 === 1 ? cIris : cPaper;
      colors[i * 3] = pick.r;
      colors[i * 3 + 1] = pick.g;
      colors[i * 3 + 2] = pick.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.068,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    neuralGroup.add(pointsMesh);

    // Connect nearest nodes with faint synaptic edges
    const edgeCoords: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 1.35) {
          edgeCoords.push(
            positions[i * 3],
            positions[i * 3 + 1],
            positions[i * 3 + 2],
            positions[j * 3],
            positions[j * 3 + 1],
            positions[j * 3 + 2]
          );
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(edgeCoords, 3)
    );
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x3b6dff,
      transparent: true,
      opacity: 0.16,
    });
    neuralGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));

    // ---------- GROUP 2: Sculptural 3D "AD" Monogram ----------
    const monoGroup = new THREE.Group();
    root.add(monoGroup);

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 4,
      curveSegments: 24,
    };

    const metalMat = new THREE.MeshPhysicalMaterial({
      color: 0x161d2e,
      metalness: 0.85,
      roughness: 0.22,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      emissive: 0x101d4a,
      emissiveIntensity: 0.45,
    });

    const accentEdgeMat = new THREE.LineBasicMaterial({
      color: 0x6b93ff,
      transparent: true,
      opacity: 0.55,
    });

    // Letter A with triangular counter hole
    const shapeA = new THREE.Shape();
    shapeA.moveTo(-2.0, -1.15);
    shapeA.lineTo(-1.12, 1.18);
    shapeA.lineTo(-0.74, 1.18);
    shapeA.lineTo(0.12, -1.15);
    shapeA.lineTo(-0.34, -1.15);
    shapeA.lineTo(-0.55, -0.52);
    shapeA.lineTo(-1.31, -0.52);
    shapeA.lineTo(-1.54, -1.15);
    shapeA.closePath();

    const holeA = new THREE.Path();
    holeA.moveTo(-1.19, -0.14);
    holeA.lineTo(-0.67, -0.14);
    holeA.lineTo(-0.93, 0.62);
    holeA.closePath();
    shapeA.holes.push(holeA);

    const geoA = new THREE.ExtrudeGeometry(shapeA, extrudeSettings);
    geoA.translate(0, 0, -0.21);
    const meshA = new THREE.Mesh(geoA, metalMat);
    const edgeA = new THREE.LineSegments(
      new THREE.EdgesGeometry(geoA, 22),
      accentEdgeMat
    );
    monoGroup.add(meshA, edgeA);

    // Letter D with rounded counter hole
    const shapeD = new THREE.Shape();
    shapeD.moveTo(0.28, -1.15);
    shapeD.lineTo(1.06, -1.15);
    shapeD.bezierCurveTo(1.92, -1.15, 2.28, -0.62, 2.28, 0.02);
    shapeD.bezierCurveTo(2.28, 0.68, 1.9, 1.18, 1.06, 1.18);
    shapeD.lineTo(0.28, 1.18);
    shapeD.closePath();

    const holeD = new THREE.Path();
    holeD.moveTo(0.72, -0.76);
    holeD.lineTo(1.02, -0.76);
    holeD.bezierCurveTo(1.56, -0.76, 1.82, -0.44, 1.82, 0.02);
    holeD.bezierCurveTo(1.82, 0.48, 1.56, 0.8, 1.02, 0.8);
    holeD.lineTo(0.72, 0.8);
    holeD.closePath();
    shapeD.holes.push(holeD);

    const geoD = new THREE.ExtrudeGeometry(shapeD, extrudeSettings);
    geoD.translate(0, 0, -0.21);
    const meshD = new THREE.Mesh(geoD, metalMat);
    const edgeD = new THREE.LineSegments(
      new THREE.EdgesGeometry(geoD, 22),
      accentEdgeMat
    );
    monoGroup.add(meshD, edgeD);

    // Minimalist cobalt orbital slice behind monogram
    const monoRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.012, 16, 128),
      new THREE.MeshBasicMaterial({
        color: 0x3b6dff,
        transparent: true,
        opacity: 0.45,
      })
    );
    monoRing.rotation.set(0.35, -0.28, 0);
    monoGroup.add(monoRing);

    const monoDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 24, 24),
      new THREE.MeshStandardMaterial({
        color: 0x6b93ff,
        emissive: 0x3b6dff,
        emissiveIntensity: 1.4,
        roughness: 0.15,
      })
    );
    monoDot.position.set(2.45, -0.95, 0.25);
    monoGroup.add(monoDot);

    monoGroup.visible = modeRef.current === "monogram";
    monoGroup.scale.setScalar(modeRef.current === "monogram" ? 0.92 : 0.01);

    // Mouse parallax
    let targetRX = 0;
    let targetRY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      targetRY = x * 0.28;
      targetRX = y * 0.18;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0 && renderer) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      const isMono = modeRef.current === "monogram";

      // Smooth morph transition between neural framing and 3D AD monogram
      const targetMonoScale = isMono ? 0.9 : 0.01;
      const nextMono = THREE.MathUtils.lerp(
        monoGroup.scale.x,
        targetMonoScale,
        0.08
      );
      monoGroup.scale.setScalar(nextMono);
      monoGroup.visible = nextMono > 0.04;

      const targetNeuralScale = isMono ? 1.15 : 1.0;
      neuralGroup.scale.setScalar(
        THREE.MathUtils.lerp(neuralGroup.scale.x, targetNeuralScale, 0.06)
      );
      neuralWire.visible = !isMono;

      root.rotation.y = THREE.MathUtils.lerp(root.rotation.y, targetRY, 0.06);
      root.rotation.x = THREE.MathUtils.lerp(root.rotation.x, targetRX, 0.06);

      if (!prefersReduced) {
        ringA.rotation.z = t * 0.08;
        ringB.rotation.z = -t * 0.06;
        neuralWire.rotation.y = t * 0.05;
        pointsMesh.rotation.y = t * 0.045;
        monoGroup.rotation.y = Math.sin(t * 0.45) * 0.24;
        monoGroup.rotation.x = Math.cos(t * 0.35) * 0.07;
        monoDot.position.y = -0.95 + Math.sin(t * 1.4) * 0.09;
      }

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    if (prefersReduced) {
      renderer.render(scene, camera);
    } else {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObserver.disconnect();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          const m = obj.material;
          if (Array.isArray(m)) m.forEach((mat) => mat.dispose());
          else m?.dispose();
        }
      });
    };
  }, []);

  if (fallback) {
    return (
      <div
        className={`flex items-center justify-center ${className}`}
        aria-hidden="true"
      >
        <div className="h-[340px] w-[340px] rounded-full border border-[#3B6DFF]/30 bg-[radial-gradient(circle_at_30%_30%,rgba(59,109,255,0.22),transparent_65%)]" />
      </div>
    );
  }

  return <div ref={containerRef} className={className} aria-hidden="true" />;
}
