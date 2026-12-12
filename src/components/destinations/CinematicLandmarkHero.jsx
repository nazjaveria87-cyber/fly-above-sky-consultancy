import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LayeredDestinationVisual from "./LayeredDestinationVisual";

gsap.registerPlugin(ScrollTrigger);

export default function CinematicLandmarkHero({ destination }) {
  const heroRef = useRef(null);
  const bgLayerRef = useRef(null);
  const typoLayerRef = useRef(null);
  const fgLayerRef = useRef(null);
  const supportLayerRef = useRef(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Initial cinematic entrance
      gsap.from(".dest-hero-study-label", {
        y: 14,
        opacity: 0.25,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });

      gsap.from(".dest-hero-country-title", {
        clipPath: "inset(0 0 100% 0)",
        y: 28,
        duration: 0.85,
        delay: 0.08,
        ease: "power3.out",
        clearProps: "transform,clipPath"
      });

      gsap.from(fgLayerRef.current, {
        y: 20,
        duration: 0.9,
        delay: 0.06,
        ease: "power3.out",
        clearProps: "transform"
      });

      gsap.from(supportLayerRef.current, {
        y: 16,
        opacity: 0.25,
        duration: 0.7,
        delay: 0.22,
        ease: "power2.out",
        clearProps: "transform,opacity"
      });

      // Bounded scroll-linked parallax inside .dest-cinematic-hero (no pinning)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
          invalidateOnRefresh: true
        }
      });

      tl.to(bgLayerRef.current, { y: 22, scale: 1.03, ease: "none" }, 0)
        .to(typoLayerRef.current, { y: 42, opacity: 0.45, ease: "none" }, 0)
        .to(fgLayerRef.current, { y: -12, ease: "none" }, 0);
    }, heroEl);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        ScrollTrigger.refresh();
      });
    }

    // Subtle desktop pointer-responsive parallax
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const handlePointerMove = (e) => {
      if (!finePointer.matches) return;
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

      heroEl.style.setProperty("--hero-bg-x", `${(nx * -12).toFixed(1)}px`);
      heroEl.style.setProperty("--hero-bg-y", `${(ny * -8).toFixed(1)}px`);
      heroEl.style.setProperty("--hero-fg-x", `${(nx * 14).toFixed(1)}px`);
      heroEl.style.setProperty("--hero-fg-y", `${(ny * 10).toFixed(1)}px`);
    };

    const handlePointerLeave = () => {
      heroEl.style.setProperty("--hero-bg-x", "0px");
      heroEl.style.setProperty("--hero-bg-y", "0px");
      heroEl.style.setProperty("--hero-fg-x", "0px");
      heroEl.style.setProperty("--hero-fg-y", "0px");
    };

    heroEl.addEventListener("pointermove", handlePointerMove, { passive: true });
    heroEl.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      heroEl.removeEventListener("pointermove", handlePointerMove);
      heroEl.removeEventListener("pointerleave", handlePointerLeave);
      ctx.revert();
    };
  }, [destination.id]);

  return (
    <section
      ref={heroRef}
      className="dest-cinematic-hero"
      aria-label={`Study in ${destination.name}`}
    >
      <LayeredDestinationVisual
        destination={destination}
        bgLayerRef={bgLayerRef}
        typoLayerRef={typoLayerRef}
        fgLayerRef={fgLayerRef}
        supportLayerRef={supportLayerRef}
      />
    </section>
  );
}
