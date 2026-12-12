import React, { useEffect, useRef } from "react";

/**
 * Lightweight 3D-projected Canvas Globe with rotating latitude/longitude rings,
 * continental dot-matrix clusters, glowing travel hub nodes, and curved golden orbital arcs.
 * Respects prefers-reduced-motion and cleans up its animation frame on unmount.
 */

const LAND_PATCHES = [
  // North America
  [48, -105, 18], [38, -95, 16], [56, -115, 14], [24, -102, 8],
  // South America
  [-8, -60, 14], [-22, -58, 12], [-36, -65, 8],
  // Europe
  [48, 10, 12], [54, 18, 10], [42, 12, 7], [52, -2, 6],
  // Africa
  [18, 12, 16], [2, 22, 14], [-16, 24, 12], [-28, 24, 8],
  // Middle East & South Asia
  [26, 46, 10], [30, 68, 10], [20, 78, 10], [35, 54, 8],
  // East & Southeast Asia
  [36, 104, 16], [46, 118, 14], [28, 114, 12], [14, 102, 9], [56, 86, 16],
  // Australia
  [-25, 134, 12]
];

const HUBS = [
  { name: "Pakistan", lat: 30.2, lon: 71.5 },
  { name: "Italy", lat: 41.9, lon: 12.5 },
  { name: "China", lat: 39.9, lon: 116.4 },
  { name: "Saudi Arabia", lat: 21.4, lon: 39.8 },
  { name: "UAE", lat: 25.2, lon: 55.3 },
  { name: "UK", lat: 51.5, lon: -0.1 }
];

const ROUTES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 5]
];

function degToRad(deg) {
  return (deg * Math.PI) / 180;
}

function latLonToVec(lat, lon) {
  const phi = degToRad(90 - lat);
  const theta = degToRad(lon + 180);
  return {
    x: -Math.sin(phi) * Math.cos(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.sin(theta)
  };
}

function generateGlobePoints() {
  const points = [];
  const stepLat = 6.5;
  for (let lat = -65; lat <= 75; lat += stepLat) {
    const circumferenceScale = Math.max(0.25, Math.cos(degToRad(lat)));
    const stepLon = 6.5 / circumferenceScale;
    for (let lon = -180; lon < 180; lon += stepLon) {
      let isLand = false;
      for (let i = 0; i < LAND_PATCHES.length; i++) {
        const [pLat, pLon, rad] = LAND_PATCHES[i];
        const dLat = lat - pLat;
        let dLon = Math.abs(lon - pLon);
        if (dLon > 180) dLon = 360 - dLon;
        if (dLat * dLat + (dLon * 0.78) * (dLon * 0.78) <= rad * rad) {
          isLand = true;
          break;
        }
      }
      if (isLand) {
        points.push({ ...latLonToVec(lat, lon), land: true });
      } else if (Math.abs(lat) % 19.5 < 3 && Math.abs(lon) % 24 < 3) {
        points.push({ ...latLonToVec(lat, lon), land: false });
      }
    }
  }
  return points;
}

const GLOBE_POINTS = generateGlobePoints();
const HUB_VECS = HUBS.map((h) => ({ ...h, vec: latLonToVec(h.lat, h.lon) }));

function rotatePoint(v, yaw, pitch) {
  // Rotate around Y (yaw)
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = v.x * cosY - v.z * sinY;
  const z1 = v.z * cosY + v.x * sinY;
  const y1 = v.y;

  // Rotate around X (pitch)
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);
  const y2 = y1 * cosP - z1 * sinP;
  const z2 = z1 * cosP + y1 * sinP;

  return { x: x1, y: y2, z: z2 };
}

export default function InteractiveGlobe3D({
  className = "",
  interactive = true,
  initialYaw = -1.1,
  rotationSpeed = 0.0028
}) {
  const canvasRef = useRef(null);
  const pointerTiltRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = null;
    let yaw = initialYaw;
    const basePitch = 0.32;
    let pulsePhase = 0;

    const updateCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize, { passive: true });

    const handlePointerMove = (e) => {
      if (!interactive || reducedMotionQuery.matches) return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      pointerTiltRef.current.targetX = Math.max(-0.22, Math.min(0.22, nx * 0.18));
      pointerTiltRef.current.targetY = Math.max(-0.22, Math.min(0.22, ny * 0.16));
    };

    const handlePointerLeave = () => {
      pointerTiltRef.current.targetX = 0;
      pointerTiltRef.current.targetY = 0;
    };

    if (interactive) {
      canvas.addEventListener("pointermove", handlePointerMove, { passive: true });
      canvas.addEventListener("pointerleave", handlePointerLeave);
    }

    const drawFrame = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (!w || !h) return;

      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.39;

      pointerTiltRef.current.x += (pointerTiltRef.current.targetX - pointerTiltRef.current.x) * 0.06;
      pointerTiltRef.current.y += (pointerTiltRef.current.targetY - pointerTiltRef.current.y) * 0.06;

      const activeYaw = yaw + pointerTiltRef.current.x;
      const activePitch = basePitch + pointerTiltRef.current.y;

      // Outer atmospheric golden-navy halo
      const haloGrad = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.32);
      haloGrad.addColorStop(0, "rgba(233, 174, 24, 0.16)");
      haloGrad.addColorStop(0.45, "rgba(30, 62, 122, 0.28)");
      haloGrad.addColorStop(1, "rgba(11, 27, 64, 0)");
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.32, 0, Math.PI * 2);
      ctx.fill();

      // 3D Globe Sphere Body with directional lighting
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.34,
        cy - radius * 0.32,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, "#1E428F");
      sphereGrad.addColorStop(0.48, "#10234B");
      sphereGrad.addColorStop(0.85, "#091638");
      sphereGrad.addColorStop(1, "#040B1F");

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(233, 174, 24, 0.36)";
      ctx.stroke();
      ctx.clip();

      // Subtle latitude & meridian wireframe inside sphere
      ctx.strokeStyle = "rgba(147, 197, 253, 0.09)";
      ctx.lineWidth = 1;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 10) {
          const p = rotatePoint(latLonToVec(lat, lon), activeYaw, activePitch);
          if (p.z > -0.05) {
            const sx = cx + p.x * radius;
            const sy = cy - p.y * radius;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Draw continental & ocean matrix dots
      for (let i = 0; i < GLOBE_POINTS.length; i++) {
        const pt = GLOBE_POINTS[i];
        const r = rotatePoint(pt, activeYaw, activePitch);
        if (r.z <= 0) continue;

        const sx = cx + r.x * radius;
        const sy = cy - r.y * radius;
        const depthAlpha = 0.2 + r.z * 0.8;

        if (pt.land) {
          ctx.fillStyle = `rgba(233, 174, 24, ${(depthAlpha * 0.78).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 1.3 + r.z * 1.1, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(147, 197, 253, ${(depthAlpha * 0.22).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw curved 3D great-circle travel routes
      for (let i = 0; i < ROUTES.length; i++) {
        const [aIdx, bIdx] = ROUTES[i];
        const va = HUB_VECS[aIdx].vec;
        const vb = HUB_VECS[bIdx].vec;
        const steps = 28;
        ctx.beginPath();
        let drawing = false;

        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const ix = va.x * (1 - t) + vb.x * t;
          const iy = va.y * (1 - t) + vb.y * t;
          const iz = va.z * (1 - t) + vb.z * t;
          const len = Math.hypot(ix, iy, iz) || 1;
          const arcLift = 1 + Math.sin(t * Math.PI) * 0.14;
          const p = rotatePoint(
            { x: (ix / len) * arcLift, y: (iy / len) * arcLift, z: (iz / len) * arcLift },
            activeYaw,
            activePitch
          );
          if (p.z > -0.08) {
            const sx = cx + p.x * radius;
            const sy = cy - p.y * radius;
            if (!drawing) {
              ctx.moveTo(sx, sy);
              drawing = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            drawing = false;
          }
        }
        ctx.strokeStyle = "rgba(244, 181, 27, 0.72)";
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Draw glowing hub markers
      for (let i = 0; i < HUB_VECS.length; i++) {
        const hub = HUB_VECS[i];
        const p = rotatePoint(hub.vec, activeYaw, activePitch);
        if (p.z <= 0.05) continue;

        const sx = cx + p.x * radius;
        const sy = cy - p.y * radius;
        const pulse = 3.5 + Math.sin(pulsePhase + i * 1.1) * 1.8;

        ctx.fillStyle = "rgba(233, 174, 24, 0.25)";
        ctx.beginPath();
        ctx.arc(sx, sy, pulse * 1.9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#FFE082";
        ctx.beginPath();
        ctx.arc(sx, sy, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Inner specular glass rim highlight
      const specGrad = ctx.createRadialGradient(
        cx - radius * 0.36,
        cy - radius * 0.36,
        0,
        cx - radius * 0.36,
        cy - radius * 0.36,
        radius * 0.8
      );
      specGrad.addColorStop(0, "rgba(255, 255, 255, 0.14)");
      specGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = specGrad;
      ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
      ctx.restore();
    };

    const tick = () => {
      yaw += rotationSpeed;
      pulsePhase += 0.05;
      drawFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    if (reducedMotionQuery.matches) {
      drawFrame();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    const handleMotionChange = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = null;
      if (reducedMotionQuery.matches) {
        drawFrame();
      } else {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    reducedMotionQuery.addEventListener("change", handleMotionChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updateCanvasSize);
      reducedMotionQuery.removeEventListener("change", handleMotionChange);
      if (interactive) {
        canvas.removeEventListener("pointermove", handlePointerMove);
        canvas.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, [interactive, initialYaw, rotationSpeed]);

  return (
    <canvas
      ref={canvasRef}
      className={`services-globe-canvas ${className}`}
      aria-label="Interactive 3D globe displaying international study and travel pathways"
      role="img"
    />
  );
}
