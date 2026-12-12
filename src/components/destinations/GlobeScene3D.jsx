import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import earthLandDots from "../../assets/destinations/shared/earthLandDots.json";
import { DESTINATION_ORIGIN_PAKISTAN } from "../../data/destinationPagesData";
import { createAirplaneModel } from "./AirplaneModel";
import { createAnimatedFlightRoute, latLonToVector3 } from "./AnimatedFlightRoute";
import { createDestinationLandmark3D, createFloatingAcademicObjects } from "./LandmarkModels3D";
import { isWebGLAvailable, disposeThreeResources } from "../../utils/webglSupport";

gsap.registerPlugin(ScrollTrigger);

export default function GlobeScene3D({ destination, sectionTriggerRef, onStageChange }) {
  const mountRef = useRef(null);
  const [webglReady, setWebglReady] = useState(() => isWebGLAvailable());
  const [journeyProgress, setJourneyProgress] = useState(0);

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
    renderer.toneMappingExposure = 1.2;

    mountEl.innerHTML = "";
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 80);
    camera.position.set(0, 0.4, 7.6);

    const resizeRenderer = () => {
      const rect = mountEl.getBoundingClientRect();
      const w = Math.max(260, rect.width);
      const h = Math.max(260, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resizeRenderer();

    // Lighting
    scene.add(new THREE.AmbientLight(0x93c5fd, 0.75));
    const keyLight = new THREE.DirectionalLight(0xfff4d6, 2.1);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.1);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    const goldGlowLight = new THREE.PointLight(0xe9ae18, 1.8, 12);
    goldGlowLight.position.set(0, 1.5, 4.2);
    scene.add(goldGlowLight);

    // Shared Brand Materials
    const navyMat = new THREE.MeshPhysicalMaterial({
      color: 0x10234b,
      roughness: 0.38,
      metalness: 0.28,
      clearcoat: 0.35
    });
    const globeMat = new THREE.MeshStandardMaterial({
      color: 0x071330,
      roughness: 0.72,
      metalness: 0.2
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe9ae18,
      roughness: 0.24,
      metalness: 0.8,
      emissive: 0x5c3c03,
      emissiveIntensity: 0.35
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.35,
      metalness: 0.1
    });

    const globeRadius = 2.12;
    const globeRig = new THREE.Group();
    scene.add(globeRig);

    // 1. Dark Navy Globe Sphere + Subtle Meridian Grid
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(globeRadius, 48, 48), globeMat);
    globeRig.add(sphere);

    const rimHalo = new THREE.Mesh(
      new THREE.TorusGeometry(globeRadius + 0.16, 0.012, 8, 96),
      new THREE.MeshBasicMaterial({
        color: 0xe9ae18,
        transparent: true,
        opacity: 0.26
      })
    );
    rimHalo.rotation.x = Math.PI / 2.2;
    globeRig.add(rimHalo);

    // 2. Genuine Geographic Dotted Continents from Natural Earth
    const dotPositions = new Float32Array(earthLandDots.length * 3);
    earthLandDots.forEach(([lat, lon], i) => {
      const v = latLonToVector3(lat, lon, globeRadius + 0.015);
      dotPositions[i * 3] = v.x;
      dotPositions[i * 3 + 1] = v.y;
      dotPositions[i * 3 + 2] = v.z;
    });
    const dotsGeom = new THREE.BufferGeometry();
    dotsGeom.setAttribute("position", new THREE.BufferAttribute(dotPositions, 3));
    const dotsMat = new THREE.PointsMaterial({
      color: 0xe9ae18,
      size: isMobile ? 0.048 : 0.042,
      transparent: true,
      opacity: 0.88
    });
    globeRig.add(new THREE.Points(dotsGeom, dotsMat));

    // 3. Curved Flight Route (Pakistan -> Selected Destination)
    const flight = createAnimatedFlightRoute({
      origin: DESTINATION_ORIGIN_PAKISTAN,
      destination: destination.coordinates,
      globeRadius,
      goldMat
    });
    globeRig.add(flight.routeGroup);

    // 4. Sculpted 3D Airplane Model
    const airplane = createAirplaneModel({ whiteMat, goldMat, navyMat });
    airplane.scale.setScalar(0.95);
    globeRig.add(airplane);

    // Compute target globe rotation so midpoint between Pakistan & Destination faces camera (+Z)
    const midLat = (DESTINATION_ORIGIN_PAKISTAN.lat + destination.coordinates.lat) * 0.5;
    let dLon = destination.coordinates.lon - DESTINATION_ORIGIN_PAKISTAN.lon;
    if (dLon > 180) dLon -= 360;
    if (dLon < -180) dLon += 360;
    const midLon = DESTINATION_ORIGIN_PAKISTAN.lon + dLon * 0.5;

    const midVec = latLonToVector3(midLat, midLon, 1).normalize();
    const targetYaw = Math.atan2(-midVec.x, midVec.z);
    const targetPitch = Math.asin(THREE.MathUtils.clamp(midVec.y, -0.75, 0.75));
    const startYaw = targetYaw - 0.65;

    // 5. Floating Academic Objects & Destination Landmark around the Globe
    const floatersGroup = new THREE.Group();
    scene.add(floatersGroup);

    const landmark = createDestinationLandmark3D(destination.landmarkType, {
      navyMat,
      goldMat,
      whiteMat
    });
    landmark.position.set(2.55, 0.95, 0.55);
    landmark.scale.setScalar(0.85);
    floatersGroup.add(landmark);

    const { capGroup, booksGroup, passportGroup } = createFloatingAcademicObjects({
      navyMat,
      goldMat,
      whiteMat
    });
    capGroup.position.set(-2.45, 1.15, 0.45);
    booksGroup.position.set(-2.35, -1.05, 0.65);
    passportGroup.position.set(2.35, -1.05, 0.7);
    floatersGroup.add(capGroup, booksGroup, passportGroup);

    // Scroll Progress Synchronization
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scrollState = { progress: reducedMotion ? 1 : 0 };

    const applyJourneyProgress = (p) => {
      // Stage 01->02: Globe orients cleanly toward Pakistan -> Destination
      const orientT = THREE.MathUtils.clamp(p / 0.35, 0, 1);
      const orientEase = 1 - Math.pow(1 - orientT, 2);
      globeRig.rotation.y = THREE.MathUtils.lerp(startYaw, targetYaw, orientEase);
      globeRig.rotation.x = THREE.MathUtils.lerp(0.15, targetPitch * 0.85, orientEase);

      // Stage 02->03: Route draws progressively & Airplane travels along curved 3D path
      const routeT = THREE.MathUtils.clamp((p - 0.16) / 0.66, 0, 1);
      flight.tubeGeom.setDrawRange(0, Math.floor(routeT * flight.totalDrawCount));
      flight.particleGeom.setDrawRange(0, Math.floor(routeT * flight.particleCount));

      const planePt = flight.curve.getPointAt(routeT);
      const lookT = Math.min(1, routeT + 0.02);
      const nextPt = flight.curve.getPointAt(lookT);
      airplane.position.copy(planePt);
      if (routeT < 0.99) {
        airplane.up.copy(planePt).normalize();
        airplane.lookAt(nextPt);
      }
      airplane.visible = p > 0.12;

      // Stage 04: Destination marker illuminates strongly upon arrival
      const arrived = routeT >= 0.94;
      flight.destBeacon.ringMat.opacity = arrived ? 1.0 : 0.45;
      flight.destBeacon.ring.scale.setScalar(arrived ? 1.45 : 1.0);

      const stage = p >= 0.82 ? 4 : p >= 0.42 ? 3 : p >= 0.16 ? 2 : 1;
      setJourneyProgress(Math.round(routeT * 100));
      if (onStageChange) onStageChange(stage);
    };

    applyJourneyProgress(scrollState.progress);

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
            invalidateOnRefresh: true,
            onUpdate: () => applyJourneyProgress(scrollState.progress)
          }
        });
      }, triggerEl);
    }

    // Gentle Interactive Mouse Parallax + Drag Spin (never blocks vertical scroll)
    let pointerX = 0;
    let pointerY = 0;
    let dragYawOffset = 0;
    let isDragging = false;
    let dragLastX = 0;

    const handlePointerDown = (e) => {
      if (isMobile) return;
      isDragging = true;
      dragLastX = e.clientX;
    };

    const handlePointerMove = (e) => {
      if (reducedMotion || isMobile) return;
      if (isDragging) {
        dragYawOffset += (e.clientX - dragLastX) * 0.006;
        dragLastX = e.clientX;
      }
      const rect = mountEl.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 0.35;
      pointerY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 0.25;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    mountEl.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("resize", resizeRenderer, { passive: true });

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

      if (!reducedMotion) {
        // Gentle idle oscillation & pointer parallax without overriding scroll route orientation
        camera.position.x += (pointerX * 1.4 - camera.position.x) * 0.05;
        camera.position.y += (0.4 - pointerY * 1.1 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        globeRig.rotation.y += dragYawOffset * 0.08 + Math.sin(elapsed * 0.4) * 0.0005;
        dragYawOffset *= 0.94;

        // Float academic objects & destination landmark at different depths
        landmark.position.y = 0.95 + Math.sin(elapsed * 1.1) * 0.09;
        landmark.rotation.y = elapsed * 0.35;

        capGroup.position.y = 1.15 + Math.sin(elapsed * 1.3 + 1.0) * 0.08;
        capGroup.rotation.y = Math.sin(elapsed * 0.6) * 0.3;

        booksGroup.position.y = -1.05 + Math.sin(elapsed * 1.0 + 2.2) * 0.08;
        booksGroup.rotation.y = -0.3 + Math.cos(elapsed * 0.5) * 0.2;

        passportGroup.position.y = -1.05 + Math.sin(elapsed * 1.2 + 0.5) * 0.09;
        passportGroup.rotation.y = -0.25 + Math.sin(elapsed * 0.7) * 0.22;

        // Pulse origin & destination rings
        const pulse = 1 + Math.sin(elapsed * 3.2) * 0.18;
        flight.originBeacon.ring.scale.setScalar(pulse);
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

    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      mountEl.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("resize", resizeRenderer);
      if (ctx) ctx.revert();
      disposeThreeResources(scene, renderer);
    };
  }, [destination, webglReady, sectionTriggerRef, onStageChange]);

  return (
    <div className="dest-globe-stage-shell">
      {webglReady ? (
        <>
          <div
            ref={mountRef}
            className="dest-globe-canvas-host"
            role="img"
            aria-label={`Interactive 3D globe showing an illustrative flight route from Pakistan to ${destination.name}`}
          />
          <div className="dest-globe-route-hud">
            <span className="dest-globe-route-pill">
              <span className="dest-globe-dot-origin" aria-hidden="true" />
              <span>Multan, Pakistan</span>
              <span className="dest-globe-route-arrow" aria-hidden="true">→</span>
              <span>{destination.coordinates.cityLabel}</span>
            </span>
            <span className="dest-globe-progress-label">
              Illustrative route • {journeyProgress}%
            </span>
          </div>
        </>
      ) : (
        <div className="dest-globe-static-fallback">
          <div className="dest-globe-fallback-orb" aria-hidden="true" />
          <p>
            Illustrative Journey: <strong>Pakistan → {destination.coordinates.cityLabel}</strong>
          </p>
        </div>
      )}
    </div>
  );
}
