import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import socialMediaFallback from "../../assets/contact/images/social-media-fallback.svg";
import { isWebGLAvailable, disposeThreeResources } from "../../utils/webglSupport";
import { SOCIAL_PLATFORMS } from "../../config/contactConfig";
import logoImg from "../../assets/logo.jpg";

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

function drawPhoneScreenCanvas(canvas, loadedLogo) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  // Deep Navy gradient background
  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#0B1B40");
  bg.addColorStop(0.55, "#10234B");
  bg.addColorStop(1, "#081433");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle top dynamic island notch
  ctx.fillStyle = "#040A19";
  ctx.beginPath();
  ctx.roundRect(w / 2 - 46, 18, 92, 22, 11);
  ctx.fill();

  // Header Brand Card
  ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
  ctx.beginPath();
  ctx.roundRect(24, 64, w - 48, 128, 22);
  ctx.fill();
  ctx.strokeStyle = "rgba(233, 174, 24, 0.45)";
  ctx.lineWidth = 2;
  ctx.stroke();

  if (loadedLogo) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(44, 86, 62, 62, 14);
    ctx.clip();
    ctx.drawImage(loadedLogo, 44, 86, 62, 62);
    ctx.restore();
  } else {
    ctx.fillStyle = "#E9AE18";
    ctx.beginPath();
    ctx.arc(75, 117, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 20px sans-serif";
  ctx.fillText("FLY ABOVE SKY", 122, 114);
  ctx.fillStyle = "#E9AE18";
  ctx.font = "bold 13px sans-serif";
  ctx.fillText("EDUCATIONAL CONSULTANCY", 122, 138);

  // Illustrative travel & study visual card (zero fake posts/stats)
  const cardGrad = ctx.createLinearGradient(24, 214, w - 24, 410);
  cardGrad.addColorStop(0, "#1A3B7E");
  cardGrad.addColorStop(1, "#10234B");
  ctx.fillStyle = cardGrad;
  ctx.beginPath();
  ctx.roundRect(24, 214, w - 48, 198, 24);
  ctx.fill();
  ctx.strokeStyle = "rgba(233, 174, 24, 0.35)";
  ctx.stroke();

  // Golden orbital globe illustration inside UI card
  ctx.strokeStyle = "#E9AE18";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(w / 2, 292, 42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(w / 2, 292, 20, 42, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(w / 2 - 42, 292);
  ctx.lineTo(w / 2 + 42, 292);
  ctx.stroke();

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 17px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Global Education & Visa Guidance", w / 2, 368);
  ctx.fillStyle = "#E9AE18";
  ctx.font = "600 13px sans-serif";
  ctx.fillText("Study • Work • Travel • Visas", w / 2, 392);
  ctx.textAlign = "left";

  // Bottom decorative channel pills
  const pills = [
    { label: "Study Pathways", color: "#E9AE18", text: "#0B1B40", y: 438 },
    { label: "Scholarship Updates", color: "rgba(255,255,255,0.1)", text: "#FFFFFF", y: 500 },
    { label: "Visa Guidance", color: "rgba(255,255,255,0.1)", text: "#FFFFFF", y: 562 }
  ];
  pills.forEach((p) => {
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.roundRect(24, p.y, w - 48, 46, 14);
    ctx.fill();
    ctx.fillStyle = p.text;
    ctx.font = "bold 15px sans-serif";
    ctx.fillText(p.label, 48, p.y + 28);
  });
}

function createSocialPlaqueTexture(platform) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (platform === "facebook") {
    ctx.fillStyle = "#1877F2";
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "900 175px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("f", 132, 144);
  } else if (platform === "instagram") {
    const grad = ctx.createLinearGradient(0, 256, 256, 0);
    grad.addColorStop(0, "#F58529");
    grad.addColorStop(0.5, "#DD2A7B");
    grad.addColorStop(1, "#515BD4");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.roundRect(54, 54, 148, 148, 38);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(128, 128, 36, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(174, 82, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // TikTok
    ctx.fillStyle = "#0F172A";
    ctx.fillRect(0, 0, 256, 256);

    const drawNote = (ox, oy, color) => {
      ctx.fillStyle = color;
      ctx.strokeStyle = color;
      ctx.lineWidth = 20;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(106 + ox, 168 + oy, 30, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(136 + ox, 168 + oy);
      ctx.lineTo(136 + ox, 64 + oy);
      ctx.quadraticCurveTo(156 + ox, 98 + oy, 186 + ox, 98 + oy);
      ctx.stroke();
    };
    drawNote(-6, -4, "#25F4EE");
    drawNote(6, 4, "#FE2C55");
    drawNote(0, 0, "#FFFFFF");
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function SocialMediaScene3D({ hoveredPlatform, sectionTriggerRef }) {
  const mountRef = useRef(null);
  const hoveredRef = useRef(hoveredPlatform);
  const [webglReady, setWebglReady] = useState(() => isWebGLAvailable());

  useEffect(() => {
    hoveredRef.current = hoveredPlatform;
  }, [hoveredPlatform]);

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

    mountEl.innerHTML = "";
    mountEl.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 60);
    camera.position.set(0, 0.1, 8.2);

    const resizeRenderer = () => {
      const rect = mountEl.getBoundingClientRect();
      const w = Math.max(240, rect.width);
      const h = Math.max(260, rect.height);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resizeRenderer();

    // Lighting
    scene.add(new THREE.AmbientLight(0xe0e7ff, 1.15));
    const keyLight = new THREE.DirectionalLight(0xfff7e6, 2.1);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.9);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // Materials
    const navyMetalMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1b40,
      roughness: 0.28,
      metalness: 0.45,
      clearcoat: 0.5
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xe9ae18,
      roughness: 0.22,
      metalness: 0.82
    });

    const sceneRoot = new THREE.Group();
    scene.add(sceneRoot);

    // 1. Central 3D Smartphone
    const phoneGroup = new THREE.Group();
    const chassisShape = createRoundedRectShape(2.15, 4.15, 0.28);
    const chassisGeom = new THREE.ExtrudeGeometry(chassisShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 3
    });
    chassisGeom.center();
    phoneGroup.add(new THREE.Mesh(chassisGeom, navyMetalMat));

    // Gold Bezel Rim
    const bezelShape = createRoundedRectShape(2.04, 4.04, 0.24);
    const bezelHole = createRoundedRectShape(1.94, 3.94, 0.21);
    bezelShape.holes.push(bezelHole);
    const bezelGeom = new THREE.ExtrudeGeometry(bezelShape, { depth: 0.03, bevelEnabled: false });
    bezelGeom.center();
    const bezelMesh = new THREE.Mesh(bezelGeom, goldMat);
    bezelMesh.position.z = 0.14;
    phoneGroup.add(bezelMesh);

    // Dynamic Screen CanvasTexture
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 360;
    screenCanvas.height = 660;
    drawPhoneScreenCanvas(screenCanvas, null);
    const screenTex = new THREE.CanvasTexture(screenCanvas);
    screenTex.colorSpace = THREE.SRGBColorSpace;

    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.92, 3.88),
      new THREE.MeshBasicMaterial({ map: screenTex })
    );
    screenPlane.position.z = 0.155;
    phoneGroup.add(screenPlane);

    // Load brand logo onto smartphone screen once ready
    const img = new Image();
    img.onload = () => {
      drawPhoneScreenCanvas(screenCanvas, img);
      screenTex.needsUpdate = true;
    };
    img.src = logoImg;

    sceneRoot.add(phoneGroup);

    // 2. Golden Orbital Rings
    const orbit1 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.014, 8, 80), goldMat);
    orbit1.rotation.set(Math.PI / 2.6, 0.35, 0);
    sceneRoot.add(orbit1);

    const orbit2 = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.01, 8, 80), goldMat);
    orbit2.rotation.set(Math.PI / 2.2, -0.45, 0.2);
    sceneRoot.add(orbit2);

    // 3. Floating 3D Social Media Icon Plaques
    const createSocialPlaque = (platform, basePos) => {
      const group = new THREE.Group();
      group.position.copy(basePos);

      const plaqueShape = createRoundedRectShape(0.84, 0.84, 0.2);
      const plaqueGeom = new THREE.ExtrudeGeometry(plaqueShape, {
        depth: 0.16,
        bevelEnabled: true,
        bevelThickness: 0.03,
        bevelSize: 0.03,
        bevelSegments: 2
      });
      plaqueGeom.center();

      const plaqueBody = new THREE.Mesh(plaqueGeom, navyMetalMat);
      group.add(plaqueBody);

      const frontTex = createSocialPlaqueTexture(platform);
      const frontFace = new THREE.Mesh(
        new THREE.PlaneGeometry(0.72, 0.72),
        new THREE.MeshBasicMaterial({ map: frontTex })
      );
      frontFace.position.z = 0.115;
      group.add(frontFace);

      return group;
    };

    const fbPos = new THREE.Vector3(-1.85, 0.95, 0.65);
    const igPos = new THREE.Vector3(1.88, 1.1, 0.45);
    const ttPos = new THREE.Vector3(1.75, -1.05, 0.72);

    const fbGroup = createSocialPlaque("facebook", fbPos);
    const igGroup = createSocialPlaque("instagram", igPos);
    const ttGroup = createSocialPlaque("tiktok", ttPos);

    fbGroup.userData.platformId = "facebook";
    igGroup.userData.platformId = "instagram";
    ttGroup.userData.platformId = "tiktok";

    sceneRoot.add(fbGroup, igGroup, ttGroup);

    // Interactive Raycaster so clicking or hovering the 3D social icons opens official profiles
    const socialInteractiveGroups = [fbGroup, igGroup, ttGroup];
    const socialUrlMap = Object.fromEntries(
      SOCIAL_PLATFORMS.filter((p) => p.isVerified && p.url).map((p) => [p.id, p.url])
    );
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let canvasHoveredId = null;

    const getHitPlatformId = (clientX, clientY) => {
      const rect = mountEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(socialInteractiveGroups, true);
      if (!hits.length) return null;
      let node = hits[0].object;
      while (node && !node.userData?.platformId) {
        node = node.parent;
      }
      return node?.userData?.platformId || null;
    };

    const handleCanvasPointerMove = (e) => {
      const hitId = getHitPlatformId(e.clientX, e.clientY);
      canvasHoveredId = hitId && socialUrlMap[hitId] ? hitId : null;
      mountEl.style.cursor = canvasHoveredId ? "pointer" : "";
    };

    const handleCanvasPointerLeave = () => {
      canvasHoveredId = null;
      mountEl.style.cursor = "";
    };

    const handleCanvasClick = (e) => {
      const hitId = getHitPlatformId(e.clientX, e.clientY);
      const targetUrl = hitId ? socialUrlMap[hitId] : null;
      if (targetUrl) {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
      }
    };

    mountEl.addEventListener("pointermove", handleCanvasPointerMove, { passive: true });
    mountEl.addEventListener("pointerleave", handleCanvasPointerLeave);
    mountEl.addEventListener("click", handleCanvasClick);

    // Scroll-linked entrance & smartphone rotation
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scrollTilt = 0;

    let ctx;
    if (!reducedMotion) {
      ctx = gsap.context(() => {
        gsap.from(phoneGroup.scale, {
          x: 0.76,
          y: 0.76,
          z: 0.76,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: {
            trigger: triggerEl,
            start: "top 82%",
            once: true
          }
        });

        gsap.from(fbGroup.position, {
          x: -3.4,
          y: 1.8,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: triggerEl, start: "top 82%", once: true }
        });
        gsap.from(igGroup.position, {
          x: 3.4,
          y: 2.0,
          duration: 0.9,
          delay: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: triggerEl, start: "top 82%", once: true }
        });
        gsap.from(ttGroup.position, {
          x: 3.2,
          y: -2.2,
          duration: 0.9,
          delay: 0.18,
          ease: "power3.out",
          scrollTrigger: { trigger: triggerEl, start: "top 82%", once: true }
        });

        ScrollTrigger.create({
          trigger: triggerEl,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
          onUpdate: (self) => {
            scrollTilt = (self.progress - 0.5) * 0.48;
          }
        });
      }, triggerEl);
    }

    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let rafId = null;
    const clock = new THREE.Clock();

    const animateIcon = (group, baseY, phase, isHovered, elapsed) => {
      const targetScale = isHovered ? 1.24 : 1.0;
      const targetY = baseY + (isHovered ? 0.22 : Math.sin(elapsed * 1.4 + phase) * 0.12);
      const targetRotY = isHovered ? Math.sin(elapsed * 3) * 0.25 : Math.sin(elapsed * 0.8 + phase) * 0.18;

      group.scale.x += (targetScale - group.scale.x) * 0.1;
      group.scale.y += (targetScale - group.scale.y) * 0.1;
      group.scale.z += (targetScale - group.scale.z) * 0.1;
      group.position.y += (targetY - group.position.y) * 0.1;
      group.rotation.y += (targetRotY - group.rotation.y) * 0.1;
    };

    const tick = () => {
      if (!isInViewport || !isTabVisible) {
        rafId = null;
        return;
      }
      const elapsed = clock.getElapsedTime();
      if (!reducedMotion) {
        phoneGroup.rotation.y = scrollTilt + Math.sin(elapsed * 0.7) * 0.14;
        phoneGroup.rotation.x = Math.cos(elapsed * 0.5) * 0.06;
        phoneGroup.position.y = Math.sin(elapsed * 1.0) * 0.07;

        orbit1.rotation.z = elapsed * 0.15;
        orbit2.rotation.z = -elapsed * 0.12;

        const hovered = hoveredRef.current || canvasHoveredId;
        animateIcon(fbGroup, fbPos.y, 0.2, hovered === "facebook", elapsed);
        animateIcon(igGroup, igPos.y, 1.8, hovered === "instagram", elapsed);
        animateIcon(ttGroup, ttPos.y, 3.1, hovered === "tiktok", elapsed);
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion) {
        phoneGroup.rotation.y = -0.18;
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
      mountEl.removeEventListener("pointermove", handleCanvasPointerMove);
      mountEl.removeEventListener("pointerleave", handleCanvasPointerLeave);
      mountEl.removeEventListener("click", handleCanvasClick);
      mountEl.style.cursor = "";
      if (ctx) ctx.revert();
      disposeThreeResources(scene, renderer);
    };
  }, [webglReady, sectionTriggerRef]);

  return (
    <div className="contact-social-3d-shell">
      {webglReady ? (
        <div
          ref={mountRef}
          className="contact-social-canvas-host"
          role="img"
          aria-label="Interactive 3D smartphone displaying Fly Above Sky Consultancy surrounded by floating Facebook, Instagram, and TikTok icons"
        />
      ) : (
        <img
          src={socialMediaFallback}
          alt="3D smartphone displaying Fly Above Sky Consultancy with Facebook, Instagram, and TikTok icons"
          className="contact-webgl-fallback-img"
        />
      )}
    </div>
  );
}
