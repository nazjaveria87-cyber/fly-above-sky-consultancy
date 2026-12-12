import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";
import officeMapFallback from "../../assets/contact/images/office-map-fallback.svg";
import { createAnimatedLocationPin } from "./AnimatedLocationPin";
import { isWebGLAvailable, disposeThreeResources } from "../../utils/webglSupport";
import { BUSINESS_INFO } from "../../config/contactConfig";

gsap.registerPlugin(ScrollTrigger);

function createBuildingWindowTexture(accentHex = "#E9AE18") {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#10234B";
  ctx.fillRect(0, 0, 128, 256);

  for (let row = 14; row < 242; row += 24) {
    for (let col = 14; col < 114; col += 26) {
      const lit = (row * 3 + col * 7) % 5 !== 0;
      ctx.fillStyle = lit ? accentHex : "rgba(147, 197, 253, 0.25)";
      ctx.globalAlpha = lit ? 0.55 : 0.35;
      ctx.fillRect(col, row, 14, 13);
    }
  }
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const CITY_BUILDINGS = [
  // [x, z, width, depth, height, delayOrder]
  [-3.4, -3.2, 1.15, 1.1, 1.5, 0.05],
  [-1.8, -3.3, 1.0, 1.0, 2.0, 0.1],
  [2.5, -3.1, 1.25, 1.1, 1.8, 0.14],
  [3.7, -1.6, 1.05, 1.15, 1.35, 0.18],
  [-3.5, -1.3, 1.2, 1.2, 1.9, 0.08],
  [-1.9, -1.4, 0.95, 0.95, 1.25, 0.12],
  [-3.4, 1.6, 1.15, 1.05, 1.45, 0.16],
  [-1.7, 1.8, 1.1, 1.15, 2.1, 0.2],
  [2.6, 1.7, 1.2, 1.1, 1.75, 0.22],
  [3.6, 3.2, 1.0, 1.0, 1.3, 0.25],
  [-1.9, 3.5, 1.25, 0.95, 1.4, 0.21],
  [0.2, 3.4, 1.1, 1.0, 1.65, 0.24],
  [2.4, -1.3, 0.95, 0.95, 1.2, 0.15]
];

const TREE_POSITIONS = [
  [-2.6, 0.45],
  [-0.7, 0.55],
  [1.95, 0.55],
  [0.5, -2.15],
  [2.1, -2.2],
  [-2.5, -2.2],
  [1.7, 2.55]
];

export default function OfficeMapScene3D({ onStageChange, sectionTriggerRef }) {
  const mountRef = useRef(null);
  const [webglReady, setWebglReady] = useState(() => isWebGLAvailable());
  const [showFloatingLabel, setShowFloatingLabel] = useState(false);

  useEffect(() => {
    const mountEl = mountRef.current;
    const triggerEl = sectionTriggerRef?.current || mountEl;
    if (!mountEl || !triggerEl || !webglReady) return undefined;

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
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(9.8, 9.8, 9.8);
    camera.lookAt(0.2, 0.6, -0.2);

    const resizeRenderer = () => {
      const rect = mountEl.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = Math.max(240, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resizeRenderer();

    // Lighting
    scene.add(new THREE.AmbientLight(0x93c5fd, 0.75));

    const dirLight = new THREE.DirectionalLight(0xfff4d6, 1.85);
    dirLight.position.set(7, 12, 6);
    dirLight.castShadow = !isMobile;
    scene.add(dirLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 0.85);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    // Materials
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x091638,
      roughness: 0.85,
      metalness: 0.1
    });
    const roadMat = new THREE.MeshStandardMaterial({
      color: 0x132956,
      roughness: 0.72,
      metalness: 0.15
    });
    const buildingTex = createBuildingWindowTexture("#93C5FD");
    const officeTex = createBuildingWindowTexture("#FFE082");

    const buildingMat = new THREE.MeshStandardMaterial({
      map: buildingTex,
      color: 0x1c3a75,
      roughness: 0.45,
      metalness: 0.25
    });
    const officeMat = new THREE.MeshStandardMaterial({
      map: officeTex,
      color: 0x1e438c,
      roughness: 0.35,
      metalness: 0.3,
      emissive: 0x2a1d04,
      emissiveIntensity: 0.35
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe9ae18,
      roughness: 0.22,
      metalness: 0.8,
      emissive: 0x6b4704,
      emissiveIntensity: 0.35
    });
    const deepNavyMat = new THREE.MeshStandardMaterial({
      color: 0x0b1b40,
      roughness: 0.45,
      metalness: 0.2
    });
    const treeMat = new THREE.MeshStandardMaterial({
      color: 0x1e526b,
      roughness: 0.7
    });

    const cityRoot = new THREE.Group();
    scene.add(cityRoot);

    // Base Plate & Grid
    const basePlatform = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.36, 9.6), groundMat);
    basePlatform.position.y = -0.18;
    basePlatform.receiveShadow = !isMobile;
    cityRoot.add(basePlatform);

    const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(9.72, 0.08, 9.72), goldMat);
    baseTrim.position.y = -0.34;
    cityRoot.add(baseTrim);

    const grid = new THREE.GridHelper(9.4, 16, 0x264b91, 0x173163);
    grid.position.y = 0.008;
    cityRoot.add(grid);

    // Streets (Main Avenue + Cross Boulevard)
    const roadEastWest = new THREE.Mesh(new THREE.BoxGeometry(9.4, 0.025, 1.1), roadMat);
    roadEastWest.position.set(0, 0.014, 0);
    cityRoot.add(roadEastWest);

    const roadNorthSouth = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.025, 9.4), roadMat);
    roadNorthSouth.position.set(0, 0.014, 0);
    cityRoot.add(roadNorthSouth);

    // Miniature City Buildings (Stage 01 animated rise)
    const animatedBuildings = [];
    CITY_BUILDINGS.forEach(([x, z, w, d, h, delayOrder]) => {
      const geom = new THREE.BoxGeometry(w, h, d);
      geom.translate(0, h / 2, 0);
      const mesh = new THREE.Mesh(geom, buildingMat);
      mesh.position.set(x, 0, z);
      mesh.castShadow = !isMobile;
      mesh.receiveShadow = !isMobile;
      cityRoot.add(mesh);
      animatedBuildings.push({ mesh, delayOrder });
    });

    // Highlighted Office Building (Citi Tower representation)
    const officeTowerPos = new THREE.Vector3(1.15, 0, -1.15);
    const officeGroup = new THREE.Group();
    officeGroup.position.copy(officeTowerPos);

    const officeHeight = 2.45;
    const officeBodyGeom = new THREE.BoxGeometry(1.35, officeHeight, 1.35);
    officeBodyGeom.translate(0, officeHeight / 2, 0);
    const officeBody = new THREE.Mesh(officeBodyGeom, officeMat);
    officeBody.castShadow = !isMobile;
    officeGroup.add(officeBody);

    const officeCrown = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.14, 1.42), goldMat);
    officeCrown.position.y = officeHeight + 0.07;
    officeGroup.add(officeCrown);

    const officePlaza = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.05, 1.72), deepNavyMat);
    officePlaza.position.y = 0.025;
    officeGroup.add(officePlaza);

    cityRoot.add(officeGroup);
    animatedBuildings.push({ mesh: officeGroup, delayOrder: 0.1 });

    // Trees
    const animatedTrees = [];
    TREE_POSITIONS.forEach(([tx, tz], idx) => {
      const tGroup = new THREE.Group();
      tGroup.position.set(tx, 0, tz);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.22, 8), deepNavyMat);
      trunk.position.y = 0.11;
      const foliage = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.44, 10), treeMat);
      foliage.position.y = 0.4;
      tGroup.add(trunk, foliage);
      cityRoot.add(tGroup);
      animatedTrees.push({ mesh: tGroup, delayOrder: 0.08 + idx * 0.025 });
    });

    // Stage 02 — Golden Navigation Route along Streets
    const routeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.2, 0.07, 0.18),
      new THREE.Vector3(-1.4, 0.07, 0.18),
      new THREE.Vector3(0.18, 0.07, 0.18),
      new THREE.Vector3(0.18, 0.07, -1.15),
      new THREE.Vector3(0.55, 0.07, -1.15)
    ]);
    const tubularSegments = 96;
    const radialSegments = 8;
    const routeGeom = new THREE.TubeGeometry(routeCurve, tubularSegments, 0.065, radialSegments, false);
    const totalIndices = routeGeom.index ? routeGeom.index.count : routeGeom.attributes.position.count;
    routeGeom.setDrawRange(0, 0);

    const routeMesh = new THREE.Mesh(routeGeom, goldMat);
    cityRoot.add(routeMesh);

    // Moving light orb along the navigation route
    const routeOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffe082 })
    );
    const routeOrbLight = new THREE.PointLight(0xe9ae18, 2.2, 4.5);
    routeOrb.add(routeOrbLight);
    routeOrb.visible = false;
    cityRoot.add(routeOrb);

    // Stage 03 — Sculpted Golden 3D Location Pin & Ripple
    const {
      pinGroup,
      rippleGroup,
      ripple1,
      ripple2,
      rippleMat1,
      rippleMat2,
      spotGlow
    } = createAnimatedLocationPin({ goldMat, deepNavyMat });

    const pinRestY = officeHeight + 0.35;
    pinGroup.position.set(officeTowerPos.x, pinRestY + 3.2, officeTowerPos.z);
    pinGroup.scale.setScalar(0.01);
    cityRoot.add(pinGroup);

    rippleGroup.position.set(officeTowerPos.x, officeHeight + 0.16, officeTowerPos.z);
    cityRoot.add(rippleGroup);

    // Scroll Progress State
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrollState = { progress: reducedMotion ? 1 : 0 };

    const applyScrollProgress = (p) => {
      // Stage 01: City Reveal (0 -> 0.36)
      animatedBuildings.forEach(({ mesh, delayOrder }) => {
        const local = THREE.MathUtils.clamp((p - delayOrder) / 0.24, 0, 1);
        const eased = 1 - Math.pow(1 - local, 3);
        mesh.scale.y = Math.max(0.02, eased);
        mesh.visible = local > 0.01;
      });
      animatedTrees.forEach(({ mesh, delayOrder }) => {
        const local = THREE.MathUtils.clamp((p - delayOrder) / 0.2, 0, 1);
        mesh.scale.setScalar(Math.max(0.02, local));
        mesh.visible = local > 0.01;
      });

      // Gentle isometric camera glide in
      const camT = THREE.MathUtils.clamp(p / 0.45, 0, 1);
      camera.position.set(
        THREE.MathUtils.lerp(10.6, 7.6, camT),
        THREE.MathUtils.lerp(10.4, 7.5, camT),
        THREE.MathUtils.lerp(10.6, 7.8, camT)
      );
      camera.lookAt(
        THREE.MathUtils.lerp(0, 0.45, camT),
        THREE.MathUtils.lerp(0.4, 1.15, camT),
        THREE.MathUtils.lerp(0, -0.45, camT)
      );

      // Stage 02: Golden Navigation Route (0.24 -> 0.62)
      const routeT = THREE.MathUtils.clamp((p - 0.24) / 0.38, 0, 1);
      const drawCount = Math.floor(routeT * totalIndices);
      routeGeom.setDrawRange(0, drawCount);

      if (routeT > 0.02 && routeT < 0.99) {
        routeOrb.visible = true;
        const pt = routeCurve.getPointAt(routeT);
        routeOrb.position.copy(pt);
      } else {
        routeOrb.visible = false;
      }

      // Stage 03: Location Pin Descent & Ripple (0.56 -> 0.85)
      const pinT = THREE.MathUtils.clamp((p - 0.56) / 0.26, 0, 1);
      const pinEase = 1 - Math.pow(1 - pinT, 3);
      pinGroup.scale.setScalar(Math.max(0.01, pinEase));
      pinGroup.position.y = THREE.MathUtils.lerp(pinRestY + 3.2, pinRestY, pinEase);
      spotGlow.intensity = pinEase * 2.6;

      const rippleT = THREE.MathUtils.clamp((p - 0.74) / 0.2, 0, 1);
      ripple1.scale.setScalar(0.6 + rippleT * 1.4);
      rippleMat1.opacity = (1 - rippleT) * 0.75 * (pinT > 0.65 ? 1 : 0);
      ripple2.scale.setScalar(0.4 + rippleT * 1.9);
      rippleMat2.opacity = (1 - rippleT) * 0.5 * (pinT > 0.65 ? 1 : 0);

      // Stage 04: Floating Office Info Label (0.78 -> 1.0)
      const stage = p >= 0.78 ? 4 : p >= 0.56 ? 3 : p >= 0.24 ? 2 : 1;
      setShowFloatingLabel(p >= 0.78);
      if (onStageChange) {
        onStageChange(stage);
      }
    };

    applyScrollProgress(scrollState.progress);

    let ctx;
    if (!reducedMotion) {
      ctx = gsap.context(() => {
        gsap.to(scrollState, {
          progress: 1,
          ease: "none",
          scrollTrigger: {
            trigger: triggerEl,
            start: "top 80%",
            end: "bottom 78%",
            scrub: 0.45,
            onUpdate: () => applyScrollProgress(scrollState.progress)
          }
        });
      }, triggerEl);
    }

    // Idle subtle pin float & viewport pause
    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let rafId = null;
    const clock = new THREE.Clock();

    const tick = () => {
      if (!isInViewport || !isTabVisible) {
        rafId = null;
        return;
      }
      const elapsed = clock.getElapsedTime();
      if (!reducedMotion && scrollState.progress >= 0.8) {
        pinGroup.position.y = pinRestY + Math.sin(elapsed * 2.2) * 0.09;
        pinGroup.rotation.y = Math.sin(elapsed * 0.8) * 0.25;
      }
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion) {
        renderer.render(scene, camera);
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
    window.addEventListener("resize", resizeRenderer, { passive: true });

    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", resizeRenderer);
      if (ctx) ctx.revert();
      disposeThreeResources(scene, renderer);
    };
  }, [webglReady, onStageChange, sectionTriggerRef]);

  return (
    <div className="contact-office-3d-frame">
      {webglReady ? (
        <>
          <div
            ref={mountRef}
            className="contact-office-canvas-host"
            role="img"
            aria-label="Interactive 3D miniature city map illustrating Fly Above Sky Consultancy's Multan office location"
          />

          {/* Stage 04 Floating Office Label near Location Pin */}
          <div className={`office-floating-pin-label ${showFloatingLabel ? "is-visible" : ""}`}>
            <span className="office-floating-pin-dot" aria-hidden="true" />
            <div>
              <strong>{BUSINESS_INFO.companyName}</strong>
              <span>{BUSINESS_INFO.officeShortLabel}</span>
            </div>
          </div>
        </>
      ) : (
        <img
          src={officeMapFallback}
          alt="Illustrative 3D isometric city map showing Fly Above Sky Consultancy office pin"
          className="contact-webgl-fallback-img"
        />
      )}

      <div className="office-illustrative-caption">
        <MapPin size={13} aria-hidden="true" />
        <span>Illustrative 3D location visualization</span>
      </div>
    </div>
  );
}
