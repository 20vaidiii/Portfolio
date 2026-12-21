import React, { useEffect, useRef } from "react";
import * as THREE from "three";

function ThreeScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 11;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Soft pastel aurora lighting
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.9);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x7aaceb, 32, 30);
    blueLight.position.set(6, 5, 6);
    scene.add(blueLight);

    const pinkLight = new THREE.PointLight(0xef99b4, 28, 30);
    pinkLight.position.set(-6, -4, 5);
    scene.add(pinkLight);

    const mintLight = new THREE.PointLight(0x7ee8d8, 20, 28);
    mintLight.position.set(0, 6, -4);
    scene.add(mintLight);

    const group = new THREE.Group();
    scene.add(group);

    // Centerpiece wireframe + glossy torus knot
    const knotGeo = new THREE.TorusKnotGeometry(1.55, 0.42, 120, 18);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0x7aaceb,
      roughness: 0.18,
      metalness: 0.15,
      transmission: 0.35,
      transparent: true,
      opacity: 0.55,
      wireframe: false,
    });
    const torusKnot = new THREE.Mesh(knotGeo, knotMat);
    torusKnot.position.set(4.2, 0.8, -2.5);
    group.add(torusKnot);

    // Floating iridescent geometric shapes
    const shapes = [
      {
        geo: new THREE.IcosahedronGeometry(0.95, 0),
        color: 0xef99b4,
        pos: [-4.8, 2.6, -1.8],
        wire: true,
      },
      {
        geo: new THREE.OctahedronGeometry(0.85, 0),
        color: 0xbfaee4,
        pos: [-4.2, -2.8, -1.2],
        wire: false,
      },
      {
        geo: new THREE.TorusGeometry(0.9, 0.24, 16, 48),
        color: 0x7ee8d8,
        pos: [4.8, -2.6, -1.5],
        wire: false,
      },
      {
        geo: new THREE.DodecahedronGeometry(0.65, 0),
        color: 0x7aaceb,
        pos: [0.2, 3.6, -3.5],
        wire: true,
      },
    ];

    const meshes = shapes.map((s) => {
      const mat = new THREE.MeshStandardMaterial({
        color: s.color,
        roughness: 0.25,
        metalness: 0.25,
        wireframe: s.wire,
        transparent: true,
        opacity: s.wire ? 0.55 : 0.72,
      });
      const mesh = new THREE.Mesh(s.geo, mat);
      mesh.position.set(...s.pos);
      mesh.userData = {
        baseY: s.pos[1],
        speed: 0.6 + Math.random() * 0.5,
      };
      group.add(mesh);
      return mesh;
    });

    // Floating pastel particle field
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x7aaceb),
      new THREE.Color(0xef99b4),
      new THREE.Color(0xbfaee4),
      new THREE.Color(0x7ee8d8),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 24;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse & scroll parallax
    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    let frameId;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const scrollRatio = window.scrollY / (document.body.scrollHeight || 1);

      torusKnot.rotation.x = t * 0.22;
      torusKnot.rotation.y = t * 0.3;
      torusKnot.position.y = 0.8 + Math.sin(t * 0.8) * 0.35;

      meshes.forEach((m, idx) => {
        m.rotation.x = t * 0.25 * (idx % 2 === 0 ? 1 : -1);
        m.rotation.y = t * 0.32;
        m.position.y = m.userData.baseY + Math.sin(t * m.userData.speed + idx) * 0.3;
      });

      particles.rotation.y = t * 0.03 + mouse.x * 0.08;
      particles.rotation.x = mouse.y * 0.05;

      group.rotation.y += (mouse.x * 0.28 - group.rotation.y) * 0.04;
      group.rotation.x += (-mouse.y * 0.18 + scrollRatio * 0.8 - group.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      knotGeo.dispose();
      knotMat.dispose();
      shapes.forEach((s) => s.geo.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
      aria-hidden="true"
    />
  );
}

export default ThreeScene;
