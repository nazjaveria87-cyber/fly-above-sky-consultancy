import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import {
  MessageSquareHeart,
  Compass,
  FileText,
  PlaneTakeoff,
  Navigation
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const iconMap = {
  MessageSquareHeart,
  Compass,
  FileText,
  PlaneTakeoff
};

const DESKTOP_FLIGHT_PATH =
  "M 500 130 C 445 140, 445 155, 445 170 C 445 315, 585 355, 555 510 C 525 665, 415 695, 445 850 C 475 1005, 565 1045, 555 1190";

const DESKTOP_NODE_COORDS = [
  { x: "44.5%", y: "170px" },
  { x: "55.5%", y: "510px" },
  { x: "44.5%", y: "850px" },
  { x: "55.5%", y: "1190px" }
];

const MOBILE_FLIGHT_PATH =
  "M 36 55 C 58 175, 16 260, 36 355 C 58 455, 16 565, 36 660 C 58 760, 16 860, 36 945";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function AnimatedJourneyRoadmap({ steps }) {
  const sectionRef = useRef(null);
  const desktopTrackRef = useRef(null);
  const desktopGlowPathRef = useRef(null);
  const desktopPlaneRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const mobileGlowPathRef = useRef(null);
  const mobilePlaneRef = useRef(null);

  const [activeStepIndex, setActiveStepIndex] = useState(() => (prefersReducedMotion() ? 3 : 0));
  const [reachedSteps, setReachedSteps] = useState(() =>
    prefersReducedMotion() ? [true, true, true, true] : [true, false, false, false]
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (prefersReducedMotion()) {
      return undefined;
    }

    const updateProgressState = (progress) => {
      const thresholds = [0.0, 0.3, 0.62, 0.9];
      const nextReached = thresholds.map((t) => progress >= t);
      let current = 0;
      for (let i = 0; i < thresholds.length; i++) {
        if (progress >= thresholds[i]) current = i;
      }
      setReachedSteps(nextReached);
      setActiveStepIndex(current);
    };

    const mm = gsap.matchMedia();

    // Desktop S-curve ScrollTrigger + MotionPathPlugin
    mm.add("(min-width: 901px)", () => {
      const track = desktopTrackRef.current;
      const glowPath = desktopGlowPathRef.current;
      const plane = desktopPlaneRef.current;
      if (!track || !glowPath || !plane) return undefined;

      const totalLength = glowPath.getTotalLength();
      gsap.set(glowPath, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top 64%",
          end: "bottom 72%",
          scrub: 0.45,
          onUpdate: (self) => updateProgressState(self.progress)
        }
      });

      tl.to(
        glowPath,
        {
          strokeDashoffset: 0,
          ease: "none"
        },
        0
      ).to(
        plane,
        {
          motionPath: {
            path: glowPath,
            align: glowPath,
            alignOrigin: [0.5, 0.5],
            autoRotate: true
          },
          ease: "none"
        },
        0
      );

      return () => {
        tl.kill();
      };
    });

    // Mobile curved vertical route ScrollTrigger + MotionPathPlugin
    mm.add("(max-width: 900px)", () => {
      const track = mobileTrackRef.current;
      const glowPath = mobileGlowPathRef.current;
      const plane = mobilePlaneRef.current;
      if (!track || !glowPath || !plane) return undefined;

      const totalLength = glowPath.getTotalLength();
      gsap.set(glowPath, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top 68%",
          end: "bottom 75%",
          scrub: 0.45,
          onUpdate: (self) => updateProgressState(self.progress)
        }
      });

      tl.to(
        glowPath,
        {
          strokeDashoffset: 0,
          ease: "none"
        },
        0
      ).to(
        plane,
        {
          motionPath: {
            path: glowPath,
            align: glowPath,
            alignOrigin: [0.5, 0.5],
            autoRotate: true
          },
          ease: "none"
        },
        0
      );

      return () => {
        tl.kill();
      };
    });

    // Header entrance animation
    const ctx = gsap.context(() => {
      gsap.from(".roadmap-header-reveal", {
        y: 18,
        opacity: 0.25,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".roadmap-header",
          start: "top 95%",
          once: true
        }
      });
    }, section);

    ScrollTrigger.refresh();

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="services-roadmap-section"
      aria-labelledby="roadmap-section-heading"
    >
      {/* Decorative Starfield & Subtle Depth */}
      <div className="roadmap-bg-decor" aria-hidden="true">
        <div className="roadmap-radial-glow roadmap-radial-top" />
        <div className="roadmap-radial-glow roadmap-radial-bottom" />
        <span className="roadmap-star roadmap-star-1" />
        <span className="roadmap-star roadmap-star-2" />
        <span className="roadmap-star roadmap-star-3" />
        <span className="roadmap-star roadmap-star-4" />
        <span className="roadmap-star roadmap-star-5" />
        <span className="roadmap-star roadmap-star-6" />
      </div>

      <div className="container roadmap-container">
        {/* Section Header */}
        <div className="roadmap-header">
          <div className="services-eyebrow-pill services-eyebrow-dark roadmap-header-reveal">
            <Navigation size={14} aria-hidden="true" />
            <span>HOW IT WORKS</span>
          </div>

          <h2 id="roadmap-section-heading" className="roadmap-heading roadmap-header-reveal">
            Your Journey <span className="text-gold-accent">Starts Here.</span>
          </h2>

          <p className="roadmap-subtext roadmap-header-reveal">
            Four simple steps towards your next international opportunity.
          </p>
        </div>

        {/* Desktop S-Shaped Scroll-Controlled Flight Roadmap */}
        <div ref={desktopTrackRef} className="roadmap-desktop-track">
          {/* Center SVG Curved S-Path + Animated Golden Route + Scroll-Linked Airplane */}
          <svg
            className="roadmap-svg-overlay"
            viewBox="0 0 1000 1360"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="roadmapGoldRoute" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#FFE082" />
                <stop offset="50%" stopColor="#E9AE18" />
                <stop offset="100%" stopColor="#FFE082" />
              </linearGradient>
              <filter id="routeGlow" x="-20%" y="-10%" width="140%" height="120%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Muted dotted base flight path */}
            <path
              d={DESKTOP_FLIGHT_PATH}
              stroke="rgba(255, 255, 255, 0.22)"
              strokeWidth="3"
              strokeDasharray="8 11"
              strokeLinecap="round"
            />

            {/* Progressive illuminated golden flight route */}
            <path
              ref={desktopGlowPathRef}
              d={DESKTOP_FLIGHT_PATH}
              stroke="url(#roadmapGoldRoute)"
              strokeWidth="4"
              strokeLinecap="round"
              filter="url(#routeGlow)"
            />

            {/* Golden Airplane positioned & auto-rotated along SVG path */}
            <g ref={desktopPlaneRef} className="roadmap-airplane-group">
              <circle r="28" fill="rgba(233, 174, 24, 0.22)" />
              <circle r="19" fill="rgba(11, 27, 64, 0.85)" stroke="#E9AE18" strokeWidth="1.5" />
              <image
                href="/images/services/journey-airplane.svg"
                x="-22"
                y="-22"
                width="44"
                height="44"
              />
            </g>
          </svg>

          {/* 4 Alternating Journey Steps (Left, Right, Left, Right) */}
          {steps.map((item, idx) => {
            const IconComponent = iconMap[item.iconName] || Compass;
            const isReached = reachedSteps[idx];
            const isActive = activeStepIndex === idx;
            const coord = DESKTOP_NODE_COORDS[idx];

            return (
              <div
                key={item.step}
                className={`roadmap-step-row roadmap-side-${item.side} ${
                  isReached ? "is-reached" : ""
                } ${isActive ? "is-active" : ""}`}
                style={{ top: coord.y }}
              >
                {/* Step Content Card (Strictly positioned on Left or Right side, clear of center path) */}
                <div className="roadmap-step-card">
                  <div className="roadmap-step-card-top">
                    <span className="roadmap-step-phase">
                      STEP {item.step} — {item.phase}
                    </span>
                    <div className="roadmap-step-icon-box" aria-hidden="true">
                      <IconComponent size={20} />
                    </div>
                  </div>

                  <h3 className="roadmap-step-title">{item.title}</h3>
                  <p className="roadmap-step-desc">{item.description}</p>
                </div>

                {/* Connector stem from center marker toward card */}
                <div
                  className={`roadmap-connector-line roadmap-connector-${item.side}`}
                  style={{ left: coord.x }}
                  aria-hidden="true"
                />

                {/* Large Circular Navy-Blue Numbered Marker with Golden Outline */}
                <div
                  className="roadmap-node-marker"
                  style={{ left: coord.x }}
                  aria-hidden="true"
                >
                  <span className="roadmap-node-pulse" />
                  <span className="roadmap-node-num">{item.step}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Compact Vertical Curved Roadmap */}
        <div ref={mobileTrackRef} className="roadmap-mobile-track">
          <svg
            className="roadmap-mobile-svg"
            viewBox="0 0 72 1000"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
          >
            <path
              d={MOBILE_FLIGHT_PATH}
              stroke="rgba(255, 255, 255, 0.22)"
              strokeWidth="2.5"
              strokeDasharray="6 8"
              strokeLinecap="round"
            />
            <path
              ref={mobileGlowPathRef}
              d={MOBILE_FLIGHT_PATH}
              stroke="#E9AE18"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <g ref={mobilePlaneRef}>
              <circle r="18" fill="rgba(11, 27, 64, 0.9)" stroke="#E9AE18" strokeWidth="1.5" />
              <image
                href="/images/services/journey-airplane.svg"
                x="-15"
                y="-15"
                width="30"
                height="30"
              />
            </g>
          </svg>

          <div className="roadmap-mobile-list">
            {steps.map((item, idx) => {
              const IconComponent = iconMap[item.iconName] || Compass;
              const isReached = reachedSteps[idx];
              const isActive = activeStepIndex === idx;

              return (
                <div
                  key={item.step}
                  className={`roadmap-mobile-item ${isReached ? "is-reached" : ""} ${
                    isActive ? "is-active" : ""
                  }`}
                >
                  <div className="roadmap-mobile-marker" aria-hidden="true">
                    <span>{item.step}</span>
                  </div>

                  <div className="roadmap-step-card roadmap-mobile-card">
                    <div className="roadmap-step-card-top">
                      <span className="roadmap-step-phase">
                        STEP {item.step} — {item.phase}
                      </span>
                      <div className="roadmap-step-icon-box" aria-hidden="true">
                        <IconComponent size={18} />
                      </div>
                    </div>
                    <h3 className="roadmap-step-title">{item.title}</h3>
                    <p className="roadmap-step-desc">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
