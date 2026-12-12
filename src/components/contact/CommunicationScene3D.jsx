import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import communicationFallback from "../../assets/contact/images/communication-fallback.svg";
import { isWebGLAvailable, disposeThreeResources } from "../../utils/webglSupport";

gsap.registerPlugin(ScrollTrigger);

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createPaperPlaneMesh(whiteMat, goldMat) {
  const group = new THREE.Group();
  const leftWingGeom = new THREE.BufferGeometry();
  const leftVerts = new Float32Array([
    0, 0, 0.34,
    -0.28, 0.06, -0.22,
    -0.03, 0.02, -0.18
  ]);
  leftWingGeom.setAttribute("position", new THREE.BufferAttribute(leftVerts, 3));
  leftWingGeom.computeVertexNormals();

  const rightWingGeom = new THREE.BufferGeometry();
  const rightVerts = new Float32Array([
    0, 0, 0.34,
    0.03, 0.02, -0.18,
    0.28, 0.06, -0.22
  ]);
  rightWingGeom.setAttribute("position", new THREE.BufferAttribute(rightVerts, 3));
  rightWingGeom.computeVertexNormals();

  const keelGeom = new THREE.BufferGeometry();
  const keelVerts = new Float32Array([
    0, 0, 0.34,
    0, -0.1, -0.18,
    0, 0.02, -0.18
  ]);
  keelGeom.setAttribute("position", new THREE.BufferAttribute(keelVerts, 3));
  keelGeom.computeVertexNormals();

  group.add(new THREE.Mesh(leftWingGeom, whiteMat));
  group.add(new THREE.Mesh(rightWingGeom, whiteMat));
  group.add(new THREE.Mesh(keelGeom, goldMat));
  return group;
}

export default function CommunicationScene3D() {
  const mountRef = useRef(null);
  const containerRef = useRef(null);
  const [webglReady, setWebglReady] = useState(() => isWebGLAvailable());

  useEffect(() => {
    const mountEl = mountRef.current;
    const containerEl = containerRef.current;
    if (!mountEl || !containerEl || !webglReady) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch {
      queueMicrotask(() => setWebglReady(false));
      return undefined;
    }

    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    mountEl.innerHTML = "";
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
    camera.position.set(0, 0.35, 8.6);

    const resizeRenderer = () => {
      const rect = mountEl.getBoundingClientRect();
      const w = Math.max(240, rect.width);
      const h = Math.max(220, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resizeRenderer();

    // Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 1.05);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff7e6, 2.2);
    keyLight.position.set(4.5, 6.2, 5.5);
    keyLight.castShadow = !isMobile;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.95);
    rimLight.position.set(-5.2, 2.5, -3.5);
    scene.add(rimLight);

    const warmGlowLight = new THREE.PointLight(0xe9ae18, 1.5, 14);
    warmGlowLight.position.set(1.5, 1.2, 3.8);
    scene.add(warmGlowLight);

    // Shared Materials
    const navyMat = new THREE.MeshPhysicalMaterial({
      color: 0x10234b,
      roughness: 0.34,
      metalness: 0.18,
      clearcoat: 0.45,
      clearcoatRoughness: 0.28
    });
    const deepNavyMat = new THREE.MeshStandardMaterial({
      color: 0x0b1b40,
      roughness: 0.45,
      metalness: 0.22
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe9ae18,
      roughness: 0.25,
      metalness: 0.78,
      emissive: 0x6b4704,
      emissiveIntensity: 0.22
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.32,
      metalness: 0.08,
      side: THREE.DoubleSide
    });

    const sceneRoot = new THREE.Group();
    scene.add(sceneRoot);

    // 1. Central Large Navy-Blue 3D Envelope
    const envelopeGroup = new THREE.Group();
    envelopeGroup.position.set(-0.1, -0.15, 0);
    envelopeGroup.rotation.set(0.14, -0.22, -0.04);

    const envShape = createRoundedRectShape(2.75, 1.82, 0.16);
    const envGeom = new THREE.ExtrudeGeometry(envShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3
    });
    envGeom.center();
    const envBody = new THREE.Mesh(envGeom, navyMat);
    envBody.castShadow = !isMobile;
    envBody.receiveShadow = !isMobile;
    envelopeGroup.add(envBody);

    // Golden Border Frame on Envelope
    const trimShape = createRoundedRectShape(2.58, 1.66, 0.12);
    const hole = createRoundedRectShape(2.48, 1.56, 0.1);
    trimShape.holes.push(hole);
    const trimGeom = new THREE.ExtrudeGeometry(trimShape, { depth: 0.03, bevelEnabled: false });
    trimGeom.center();
    const trimMesh = new THREE.Mesh(trimGeom, goldMat);
    trimMesh.position.z = 0.15;
    envelopeGroup.add(trimMesh);

    // Peeking White Card inside Envelope
    const letterShape = createRoundedRectShape(2.25, 1.15, 0.08);
    const letterGeom = new THREE.ExtrudeGeometry(letterShape, { depth: 0.04, bevelEnabled: false });
    letterGeom.center();
    const letterMesh = new THREE.Mesh(letterGeom, whiteMat);
    letterMesh.position.set(0, 0.42, 0.06);
    envelopeGroup.add(letterMesh);

    // Angled Flap & Golden Seal
    const flapShape = new THREE.Shape();
    flapShape.moveTo(-1.3, 0.85);
    flapShape.lineTo(1.3, 0.85);
    flapShape.lineTo(0, -0.12);
    flapShape.closePath();
    const flapGeom = new THREE.ExtrudeGeometry(flapShape, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2
    });
    const flapMesh = new THREE.Mesh(flapGeom, deepNavyMat);
    flapMesh.position.set(0, 0.05, 0.16);
    envelopeGroup.add(flapMesh);

    const sealGeom = new THREE.CylinderGeometry(0.22, 0.22, 0.06, 28);
    const sealMesh = new THREE.Mesh(sealGeom, goldMat);
    sealMesh.rotation.x = Math.PI / 2;
    sealMesh.position.set(0, -0.05, 0.24);
    envelopeGroup.add(sealMesh);

    sceneRoot.add(envelopeGroup);

    // 2. Small Rotating 3D Globe (Top-Left)
    const globeGroup = new THREE.Group();
    globeGroup.position.set(-1.95, 1.15, -0.35);

    const globeSphere = new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 28), navyMat);
    globeGroup.add(globeSphere);

    for (let i = 0; i < 3; i++) {
      const meridian = new THREE.Mesh(new THREE.TorusGeometry(0.635, 0.015, 8, 42), goldMat);
      meridian.rotation.y = (i * Math.PI) / 3;
      globeGroup.add(meridian);
    }
    const equator = new THREE.Mesh(new THREE.TorusGeometry(0.635, 0.016, 8, 42), goldMat);
    equator.rotation.x = Math.PI / 2;
    globeGroup.add(equator);

    // Glowing golden nodes on globe
    const nodePositions = [
      [0.42, 0.36, 0.28],
      [-0.38, 0.32, 0.38],
      [0.18, -0.34, 0.49]
    ];
    nodePositions.forEach(([nx, ny, nz]) => {
      const node = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), goldMat);
      node.position.set(nx, ny, nz);
      globeGroup.add(node);
    });
    sceneRoot.add(globeGroup);

    // 3. Floating Golden Message Bubbles at Layered Depths
    const bubblesGroup = new THREE.Group();
    const createBubble = (w, h, colorMat, dotMat) => {
      const bGroup = new THREE.Group();
      const bShape = createRoundedRectShape(w, h, h * 0.42);
      const bGeom = new THREE.ExtrudeGeometry(bShape, {
        depth: 0.14,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 2
      });
      bGeom.center();
      bGroup.add(new THREE.Mesh(bGeom, colorMat));
      for (let d = -1; d <= 1; d++) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), dotMat);
        dot.position.set(d * 0.22, 0, 0.11);
        bGroup.add(dot);
      }
      return bGroup;
    };

    const bubbleGold = createBubble(1.18, 0.62, goldMat, deepNavyMat);
    bubbleGold.position.set(1.65, 1.08, 0.55);
    bubbleGold.rotation.set(0.08, -0.25, 0.06);
    bubblesGroup.add(bubbleGold);

    const bubbleWhite = createBubble(0.95, 0.5, whiteMat, goldMat);
    bubbleWhite.position.set(1.85, -0.65, -0.45);
    bubbleWhite.rotation.set(-0.08, -0.3, -0.05);
    bubblesGroup.add(bubbleWhite);

    sceneRoot.add(bubblesGroup);

    // 4. Floating 3D Telephone Handset (Bottom-Left)
    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(-1.75, -1.05, 0.6);
    phoneGroup.rotation.set(0.2, 0.35, -0.35);

    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.42, -0.18, 0),
      new THREE.Vector3(-0.18, 0.06, 0.04),
      new THREE.Vector3(0.18, 0.06, 0.04),
      new THREE.Vector3(0.42, -0.18, 0)
    ]);
    const handleMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.095, 12, false), goldMat);
    phoneGroup.add(handleMesh);

    const earCap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.16, 18), deepNavyMat);
    earCap.position.set(-0.44, -0.22, 0);
    earCap.rotation.z = 0.55;
    phoneGroup.add(earCap);

    const mouthCap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.16, 18), deepNavyMat);
    mouthCap.position.set(0.44, -0.22, 0);
    mouthCap.rotation.z = -0.55;
    phoneGroup.add(mouthCap);

    sceneRoot.add(phoneGroup);

    // 5. Golden Orbital Rings & Subtle Paper Planes
    const orbitRing1 = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.014, 8, 80), goldMat);
    orbitRing1.rotation.set(Math.PI / 2.4, 0.25, 0);
    sceneRoot.add(orbitRing1);

    const orbitRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.01, 8, 72), goldMat);
    orbitRing2.rotation.set(Math.PI / 2.8, -0.45, 0.2);
    sceneRoot.add(orbitRing2);

    const paperPlane1 = createPaperPlaneMesh(whiteMat, goldMat);
    paperPlane1.scale.setScalar(1.15);
    sceneRoot.add(paperPlane1);

    const paperPlane2 = createPaperPlaneMesh(whiteMat, goldMat);
    paperPlane2.scale.setScalar(0.85);
    sceneRoot.add(paperPlane2);

    // Entrance & Scroll-linked GSAP transitions
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scrollScale = 1;
    let scrollYOffset = 0;

    let ctx;
    if (!reducedMotion) {
      ctx = gsap.context(() => {
        gsap.from(sceneRoot.scale, {
          x: 0.78,
          y: 0.78,
          z: 0.78,
          duration: 1.05,
          ease: "power3.out"
        });

        ScrollTrigger.create({
          trigger: containerEl,
          start: "top top",
          end: "bottom top",
          scrub: 0.7,
          onUpdate: (self) => {
            scrollScale = 1 - self.progress * 0.14;
            scrollYOffset = -self.progress * 0.45;
          }
        });
      }, containerEl);
    }

    // Pointer Parallax & Lifecycle
    let targetRotX = 0;
    let targetRotY = 0;
    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let rafId = null;
    const clock = new THREE.Clock();

    const handlePointerMove = (e) => {
      if (reducedMotion || isMobile) return;
      const rect = mountEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      targetRotY = nx * 0.22;
      targetRotX = -ny * 0.14;
      warmGlowLight.position.x = 1.5 + nx * 1.8;
      warmGlowLight.position.y = 1.2 - ny * 1.4;
    };

    const handlePointerLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    mountEl.addEventListener("pointermove", handlePointerMove, { passive: true });
    mountEl.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", resizeRenderer, { passive: true });

    const renderFrame = (elapsed) => {
      if (!reducedMotion) {
        globeGroup.rotation.y = elapsed * 0.32;
        globeGroup.position.y = 1.15 + Math.sin(elapsed * 0.9) * 0.08;

        envelopeGroup.position.y = -0.15 + Math.sin(elapsed * 1.05) * 0.1;
        envelopeGroup.rotation.z = -0.04 + Math.cos(elapsed * 0.75) * 0.03;

        bubbleGold.position.y = 1.08 + Math.sin(elapsed * 1.25 + 0.8) * 0.11;
        bubbleWhite.position.y = -0.65 + Math.sin(elapsed * 1.15 + 2.1) * 0.1;
        phoneGroup.position.y = -1.05 + Math.sin(elapsed * 1.1 + 1.4) * 0.09;

        const angle1 = elapsed * 0.55;
        paperPlane1.position.set(
          Math.cos(angle1) * 2.55,
          Math.sin(angle1) * 0.85 + 0.25,
          Math.sin(angle1) * 1.4
        );
        paperPlane1.rotation.set(0.15, -angle1, 0.2);

        const angle2 = -elapsed * 0.45 + 2.2;
        paperPlane2.position.set(
          Math.cos(angle2) * 2.15,
          Math.sin(angle2) * 0.68 - 0.35,
          Math.sin(angle2) * 1.15
        );
        paperPlane2.rotation.set(-0.1, -angle2 + Math.PI, -0.15);

        sceneRoot.rotation.y += (targetRotY - sceneRoot.rotation.y) * 0.06;
        sceneRoot.rotation.x += (targetRotX - sceneRoot.rotation.x) * 0.06;
        sceneRoot.scale.setScalar(scrollScale);
        sceneRoot.position.y = scrollYOffset;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (!isInViewport || !isTabVisible) {
        rafId = null;
        return;
      }
      renderFrame(clock.getElapsedTime());
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion) {
        renderFrame(0);
      } else if (!rafId && isInViewport && isTabVisible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewport = entry.isIntersecting;
        if (isInViewport) {
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(mountEl);

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) startLoop();
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      mountEl.removeEventListener("pointermove", handlePointerMove);
      mountEl.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", resizeRenderer);
      if (ctx) ctx.revert();
      disposeThreeResources(scene, renderer);
    };
  }, [webglReady]);

  return (
    <div ref={containerRef} className="contact-comm-scene-shell">
      {webglReady ? (
        <div
          ref={mountRef}
          className="contact-webgl-canvas-host"
          role="img"
          aria-label="Interactive 3D communication illustration featuring a navy envelope, rotating globe, floating message bubbles, telephone, and paper planes"
        />
      ) : (
        <img
          src={communicationFallback}
          alt="3D communication illustration with navy envelope, golden message bubble, and globe"
          className="contact-webgl-fallback-img"
        />
      )}
    </div>
  );
}
