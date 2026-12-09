"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export default function ArchitecturalScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(7.4, 4.6, 8.2);
    camera.lookAt(0, 1.3, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI / 3.4;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.target.set(0, 1.25, 0);

    // Lighting setup: soft studio daylight + warm interior architectural glow
    const ambient = new THREE.AmbientLight(0xfff6eb, 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.9);
    keyLight.position.set(8, 12, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xeef4ff, 0.75);
    rimLight.position.set(-7, 6, -5);
    scene.add(rimLight);

    const groundWarmLight = new THREE.PointLight(0xffcb8c, 3.2, 6.5, 1.6);
    groundWarmLight.position.set(0, 1.45, 0.2);
    scene.add(groundWarmLight);

    const upperWarmLight = new THREE.PointLight(0xffd29d, 3.4, 6.5, 1.6);
    upperWarmLight.position.set(-0.2, 3.3, 0.1);
    scene.add(upperWarmLight);

    // Materials
    const plasterMat = new THREE.MeshStandardMaterial({
      color: 0xf4f1ec,
      roughness: 0.72,
      metalness: 0.04,
    });
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0xfaf8f5,
      roughness: 0.55,
      metalness: 0.05,
    });
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0xc49a6c,
      roughness: 0.65,
      metalness: 0.05,
    });
    const darkWoodMat = new THREE.MeshStandardMaterial({
      color: 0x6c4c34,
      roughness: 0.6,
      metalness: 0.06,
    });
    const fabricMat = new THREE.MeshStandardMaterial({
      color: 0xe6ddd0,
      roughness: 0.9,
      metalness: 0.0,
    });
    const accentFabricMat = new THREE.MeshStandardMaterial({
      color: 0xb67b52,
      roughness: 0.85,
      metalness: 0.02,
    });
    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x262626,
      roughness: 0.35,
      metalness: 0.65,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdff1f5,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.1,
      reflectivity: 0.9,
      side: THREE.DoubleSide,
    });
    const plantMat = new THREE.MeshStandardMaterial({
      color: 0x456b43,
      roughness: 0.8,
      metalness: 0.0,
    });
    const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xffe4b5 });

    const villa = new THREE.Group();
    scene.add(villa);

    const addBox = (
      parent: THREE.Object3D,
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      mat: THREE.Material,
      shadow = true
    ) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = shadow;
      mesh.receiveShadow = shadow;
      parent.add(mesh);
      return mesh;
    };

    // Base shadow plinth + wood deck + steps
    addBox(villa, 4.4, 0.14, 4.4, 0, -0.32, 0, woodMat);
    addBox(villa, 4.1, 0.16, 4.1, 0, 0, 0, slabMat);
    addBox(villa, 3.6, 0.04, 3.6, 0, 0.1, 0, woodMat);
    // Entry steps on right-front
    addBox(villa, 1.15, 0.09, 0.42, 0.85, -0.18, 2.15, slabMat);
    addBox(villa, 1.15, 0.09, 0.42, 0.85, -0.07, 1.85, slabMat);

    // Ground floor back walls (cutaway L-shape)
    addBox(villa, 3.6, 1.75, 0.14, 0, 0.98, -1.73, plasterMat);
    addBox(villa, 0.14, 1.75, 3.46, -1.73, 0.98, 0, plasterMat);
    // Right accent shelving wall
    addBox(villa, 0.14, 1.75, 1.7, 1.73, 0.98, -0.88, darkWoodMat);

    // Ground floor furniture: rug, L-sofa, coffee table, armchair, credenza, lamp
    addBox(villa, 2.1, 0.02, 1.5, -0.15, 0.13, 0.15, fabricMat);
    // Sofa base & back
    addBox(villa, 1.85, 0.26, 0.72, -0.25, 0.28, -0.55, fabricMat);
    addBox(villa, 1.85, 0.36, 0.16, -0.25, 0.56, -0.83, fabricMat);
    addBox(villa, 0.16, 0.28, 0.72, -1.1, 0.44, -0.55, fabricMat);
    // Coffee table
    addBox(villa, 0.92, 0.06, 0.56, -0.15, 0.34, 0.28, darkWoodMat);
    addBox(villa, 0.65, 0.2, 0.36, -0.15, 0.22, 0.28, frameMat);
    // Accent armchair
    addBox(villa, 0.58, 0.25, 0.58, -1.15, 0.27, 0.55, accentFabricMat);
    addBox(villa, 0.58, 0.35, 0.14, -1.15, 0.52, 0.31, accentFabricMat);
    // Credenza & TV frame
    addBox(villa, 1.3, 0.36, 0.36, 0.65, 0.3, -1.42, darkWoodMat);
    addBox(villa, 0.95, 0.55, 0.04, 0.65, 1.0, -1.62, frameMat);
    // Floor lamp
    addBox(villa, 0.05, 1.15, 0.05, 1.25, 0.7, -1.35, frameMat);
    addBox(villa, 0.24, 0.2, 0.24, 1.25, 1.32, -1.35, lampGlowMat, false);

    // First floor slab + ceiling soffit
    addBox(villa, 4.15, 0.18, 4.15, 0, 1.92, 0, slabMat);
    addBox(villa, 3.6, 0.04, 3.6, 0, 2.03, 0, woodMat);

    // Upper floor cutaway back walls
    addBox(villa, 3.6, 1.75, 0.14, 0, 2.92, -1.73, plasterMat);
    addBox(villa, 0.14, 1.75, 2.4, -1.73, 2.92, -0.53, plasterMat);

    // Upper floor glass facade & corner mullions
    addBox(villa, 3.65, 1.75, 0.04, 0, 2.92, 1.75, glassMat, false);
    addBox(villa, 0.04, 1.75, 3.5, 1.78, 2.92, 0, glassMat, false);
    // Mullions
    addBox(villa, 0.07, 1.78, 0.07, 1.78, 2.92, 1.75, frameMat);
    addBox(villa, 0.07, 1.78, 0.07, -1.78, 2.92, 1.75, frameMat);
    addBox(villa, 0.07, 1.78, 0.07, 0.05, 2.92, 1.75, frameMat);
    addBox(villa, 0.07, 1.78, 0.07, 1.78, 2.92, -1.73, frameMat);

    // Balcony glass rail on left/front
    addBox(villa, 0.04, 0.55, 1.2, -1.98, 2.28, 1.15, glassMat, false);
    addBox(villa, 0.06, 0.04, 1.24, -1.98, 2.56, 1.15, frameMat);

    // Upper floor furniture: dining table, chairs, lounge sofa, artwork, plant
    addBox(villa, 1.25, 0.06, 0.72, -0.55, 2.58, -0.35, darkWoodMat);
    addBox(villa, 0.08, 0.52, 0.55, -1.05, 2.31, -0.35, frameMat);
    addBox(villa, 0.08, 0.52, 0.55, -0.05, 2.31, -0.35, frameMat);
    // Chairs
    addBox(villa, 0.34, 0.42, 0.34, -0.82, 2.26, 0.18, accentFabricMat);
    addBox(villa, 0.34, 0.42, 0.34, -0.28, 2.26, 0.18, accentFabricMat);
    // Upper lounge seat
    addBox(villa, 1.1, 0.28, 0.62, 0.85, 2.19, 0.25, fabricMat);
    addBox(villa, 1.1, 0.34, 0.14, 0.85, 2.48, 0.49, fabricMat);
    // Wall art frame
    addBox(villa, 1.1, 0.75, 0.04, 0.65, 3.0, -1.63, frameMat);
    addBox(villa, 0.96, 0.62, 0.05, 0.65, 3.0, -1.62, fabricMat);
    // Potted plant on upper floor
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.12, 0.28, 14),
      plasterMat
    );
    pot.position.set(-1.35, 2.19, 0.85);
    pot.castShadow = true;
    villa.add(pot);
    const foliage = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.28, 1),
      plantMat
    );
    foliage.position.set(-1.35, 2.52, 0.85);
    foliage.castShadow = true;
    villa.add(foliage);

    // Roof overhang slab + skylight ring
    addBox(villa, 4.3, 0.16, 4.3, 0, 3.88, 0, slabMat);
    addBox(villa, 3.7, 0.06, 3.7, 0, 3.98, 0, plasterMat);

    // Subtle ground shadow receiver
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 14),
      new THREE.ShadowMaterial({ opacity: 0.14 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.4;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // Smooth pointer parallax
    let targetRotY = -0.18;
    let targetRotX = 0.02;
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetRotY = -0.18 + nx * 0.22;
      targetRotX = 0.02 + ny * 0.08;
    };
    container.addEventListener("pointermove", handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      villa.position.y = Math.sin(t * 1.1) * 0.045;
      villa.rotation.y += (targetRotY - villa.rotation.y) * 0.05;
      villa.rotation.x += (targetRotX - villa.rotation.x) * 0.05;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D architectural cutaway model"
      className="relative h-[420px] w-full cursor-grab active:cursor-grabbing sm:h-[500px] lg:h-[560px]"
    />
  );
}
