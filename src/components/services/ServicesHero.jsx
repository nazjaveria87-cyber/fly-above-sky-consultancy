import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ArrowDown, ArrowRight, Sparkles, Compass } from "lucide-react";
import InteractiveGlobe3D from "./InteractiveGlobe3D";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const HEADING_LINES = [
  ["Your", "Dreams."],
  ["Beyond", "Borders."]
];

export default function ServicesHero() {
  const heroRef = useRef(null);
  const globeStageRef = useRef(null);
  const orbitPlaneRef = useRef(null);
  const parallaxLayerRef = useRef(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Word-by-word heading entrance
      gsap.from(".hero-word-reveal", {
        y: 34,
        opacity: 0,
        duration: 0.78,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });

      gsap.from(".hero-fade-up", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        delay: 0.28,
        ease: "power2.out",
        clearProps: "transform,opacity"
      });

      // Curved orbital airplane motion around the 3D globe
      if (orbitPlaneRef.current) {
        gsap.to(orbitPlaneRef.current, {
          motionPath: {
            path: "#hero-orbital-flight-path",
            align: "#hero-orbital-flight-path",
            alignOrigin: [0.5, 0.5],
            autoRotate: true
          },
          duration: 13,
          repeat: -1,
          ease: "none"
        });
      }

      // Scroll-linked globe scale and smooth transition downward
      if (globeStageRef.current) {
        gsap.to(globeStageRef.current, {
          scale: 0.86,
          y: 56,
          x: -18,
          ease: "none",
          scrollTrigger: {
            trigger: heroEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.85
          }
        });
      }
    }, heroEl);

    // Subtle desktop mouse-responsive parallax
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const handleMouseMove = (e) => {
      if (!finePointer.matches || !parallaxLayerRef.current) return;
      const rect = heroEl.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
      const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

      gsap.to(parallaxLayerRef.current.querySelectorAll("[data-parallax-depth]"), {
        x: (idx, el) => nx * Number(el.dataset.parallaxDepth || 18),
        y: (idx, el) => ny * Number(el.dataset.parallaxDepth || 18),
        duration: 0.9,
        ease: "power2.out",
        overwrite: "auto"
      });
    };

    heroEl.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      heroEl.removeEventListener("mousemove", handleMouseMove);
      ctx.revert();
    };
  }, []);

  const scrollToServices = () => {
    const target = document.getElementById("services-bento-grid");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section ref={heroRef} className="services-hero-section">
      {/* Soft cinematic ambient lighting layers */}
      <div className="services-hero-ambient" aria-hidden="true">
        <div className="services-hero-glow services-hero-glow-gold" />
        <div className="services-hero-glow services-hero-glow-navy" />
        <div className="services-hero-grid-pattern" />
      </div>

      <div className="container services-hero-container">
        {/* Left Column: Typography & CTAs */}
        <div className="services-hero-content">
          <div className="services-hero-eyebrow hero-fade-up">
            <Sparkles size={14} aria-hidden="true" />
            <span>OUR GLOBAL EXPERTISE</span>
          </div>

          <h1 className="services-hero-title">
            {HEADING_LINES.map((line, lIdx) => (
              <span key={lIdx} className="services-hero-title-line">
                {line.map((word, wIdx) => (
                  <span
                    key={wIdx}
                    className={`hero-word-reveal ${lIdx === 1 ? "is-gold-word" : ""}`}
                  >
                    {word}
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="services-hero-supporting hero-fade-up">
            One Consultancy. Endless Opportunities.
          </p>

          <p className="services-hero-description hero-fade-up">
            From international education and career opportunities to travel, visa assistance, and documentation support, we guide you at every step of your global journey.
          </p>

          <div className="services-hero-actions hero-fade-up">
            <button
              type="button"
              onClick={scrollToServices}
              className="btn btn-gold btn-lg services-hero-btn-primary"
            >
              <span>Explore Our Services</span>
              <ArrowDown size={18} aria-hidden="true" />
            </button>

            <Link
              to="/contact"
              className="btn btn-outline-white btn-lg services-hero-btn-secondary"
            >
              <span>Book Free Consultation</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Right Column: 3D Globe, Orbital Travel Routes, Airplane, Grad Cap & Passport */}
        <div ref={parallaxLayerRef} className="services-hero-visual-col">
          <div ref={globeStageRef} className="services-hero-globe-stage">
            <div data-parallax-depth="14" className="services-hero-globe-wrap">
              <InteractiveGlobe3D />
            </div>

            {/* Golden Orbital SVG Paths & Moving Airplane */}
            <svg
              className="services-hero-orbit-svg"
              viewBox="0 0 560 560"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFE082" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#E9AE18" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#FFE082" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              {/* Outer tilted orbital travel path */}
              <path
                id="hero-orbital-flight-path"
                d="M 48 310 C 48 165, 512 105, 512 250 C 512 395, 48 455, 48 310 Z"
                stroke="url(#heroOrbitGrad)"
                strokeWidth="1.75"
                strokeDasharray="6 7"
              />

              {/* Secondary orbital route */}
              <ellipse
                cx="280"
                cy="280"
                rx="238"
                ry="110"
                transform="rotate(24 280 280)"
                stroke="#E9AE18"
                strokeWidth="1"
                strokeOpacity="0.3"
              />

              {/* Animated orbital golden airplane */}
              <g ref={orbitPlaneRef} className="hero-orbital-plane">
                <circle r="20" fill="rgba(233, 174, 24, 0.18)" />
                <path
                  d="M-14 -2L12 -1L18 0L12 1L-14 2L-17 0L-14 -2Z"
                  fill="#FFF7DE"
                />
                <path d="M-2 -1.5L-9 -14L-4 -14L5 -1.2Z" fill="#E9AE18" />
                <path d="M-2 1.5L-9 14L-4 14L5 1.2Z" fill="#E9AE18" />
                <path d="M-12 -1.5L-16 -7L-13 -7L-9 -1.5Z" fill="#FFE082" />
                <path d="M-12 1.5L-16 7L-13 7L-9 1.5Z" fill="#FFE082" />
              </g>
            </svg>

            {/* Floating 3D Hero Airplane Render */}
            <div
              data-parallax-depth="-28"
              className="hero-float-object hero-float-airplane"
              aria-hidden="true"
            >
              <img
                src="/images/services/services-hero-airplane.svg"
                alt=""
                fetchPriority="high"
                width="180"
                height="120"
              />
            </div>

            {/* Floating 3D Graduation Cap */}
            <div
              data-parallax-depth="24"
              className="hero-float-object hero-float-cap"
              aria-hidden="true"
            >
              <div className="hero-float-card">
                <svg width="58" height="48" viewBox="0 0 64 52" fill="none">
                  <path d="M16 26V36C16 40.5 48 40.5 48 36V26" fill="#10234B" stroke="#E9AE18" strokeWidth="1.6" />
                  <path d="M4 21L32 9L60 21L32 33L4 21Z" fill="#18387A" stroke="#E9AE18" strokeWidth="2" />
                  <ellipse cx="32" cy="21" rx="3.5" ry="2" fill="#FFE082" />
                  <path d="M32 21C44 23 50 28 52 38" stroke="#E9AE18" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="52" cy="40" r="2.8" fill="#FFE082" />
                </svg>
                <span>Study Pathways</span>
              </div>
            </div>

            {/* Floating Decorative Passport Illustration */}
            <div
              data-parallax-depth="-20"
              className="hero-float-object hero-float-passport"
              aria-hidden="true"
            >
              <div className="hero-float-card hero-float-card-passport">
                <svg width="42" height="54" viewBox="0 0 46 58" fill="none">
                  <rect x="2" y="2" width="42" height="54" rx="6" fill="#10234B" stroke="#E9AE18" strokeWidth="2" />
                  <rect x="6" y="6" width="34" height="46" rx="3" stroke="#E9AE18" strokeWidth="0.8" strokeOpacity="0.5" />
                  <circle cx="23" cy="24" r="9" stroke="#E9AE18" strokeWidth="1.4" />
                  <ellipse cx="23" cy="24" rx="4" ry="9" stroke="#E9AE18" strokeWidth="1" />
                  <line x1="14" y1="24" x2="32" y2="24" stroke="#E9AE18" strokeWidth="1" />
                  <rect x="14" y="39" width="18" height="2.8" rx="1.4" fill="#E9AE18" />
                </svg>
                <span>Global Visas</span>
              </div>
            </div>

            {/* Floating Compass / Travel Tag */}
            <div
              data-parallax-depth="18"
              className="hero-float-object hero-float-compass"
              aria-hidden="true"
            >
              <div className="hero-float-pill">
                <Compass size={16} className="text-gold" />
                <span>8 Specialized Solutions</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <button
        type="button"
        onClick={scrollToServices}
        className="services-hero-scroll-indicator"
        aria-label="Scroll down to explore services"
      >
        <span className="scroll-indicator-mouse">
          <span className="scroll-indicator-wheel" />
        </span>
        <span className="scroll-indicator-label">Scroll to explore</span>
      </button>
    </section>
  );
}
