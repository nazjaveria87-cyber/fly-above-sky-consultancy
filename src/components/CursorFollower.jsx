import React, { useEffect, useRef, useState } from "react";

/**
 * Lightweight, accessible cursor-following golden orb & trailing ring.
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 */
export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef(null);
  const haloRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const hasFinePointer = finePointer.matches;
      const prefersReduced = reducedMotion.matches;
      const isDesktopWidth = window.innerWidth >= 769;
      setEnabled(hasFinePointer && !prefersReduced && isDesktopWidth);
    };

    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);
    window.addEventListener("resize", updateAvailability, { passive: true });

    return () => {
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
      window.removeEventListener("resize", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let dotX = -100;
    let dotY = -100;
    let haloX = -100;
    let haloY = -100;
    let isVisible = false;
    let isInteractive = false;
    let rafId = null;

    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, .gift-box-card, .home-dest-card, .why-visual-card';

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        dotX = mouseX;
        dotY = mouseY;
        haloX = mouseX;
        haloY = mouseY;
        isVisible = true;
      }
      const target = e.target;
      isInteractive = !!(target && target.closest && target.closest(interactiveSelector));
    };

    const handleMouseLeave = () => {
      isVisible = false;
    };

    const animate = () => {
      dotX += (mouseX - dotX) * 0.3;
      dotY += (mouseY - dotY) * 0.3;
      haloX += (mouseX - haloX) * 0.12;
      haloY += (mouseY - haloY) * 0.12;

      if (dotRef.current) {
        const dotScale = isInteractive ? 1.35 : 1;
        dotRef.current.style.opacity = isVisible ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      }

      if (haloRef.current) {
        const haloScale = isInteractive ? 1.45 : 1;
        haloRef.current.style.opacity = isVisible ? (isInteractive ? "0.95" : "0.7") : "0";
        haloRef.current.style.transform = `translate3d(${haloX}px, ${haloY}px, 0) translate(-50%, -50%) scale(${haloScale})`;
        haloRef.current.classList.toggle("is-interactive", isInteractive);
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="cursor-follower-layer" aria-hidden="true">
      <div ref={haloRef} className="cursor-follower-halo" />
      <div ref={dotRef} className="cursor-follower-dot" />
    </div>
  );
}
