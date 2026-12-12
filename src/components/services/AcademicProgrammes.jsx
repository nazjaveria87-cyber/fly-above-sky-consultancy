import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  GraduationCap,
  ScrollText,
  BookOpen,
  Stethoscope,
  HeartPulse,
  Microscope,
  Award
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const iconMap = {
  ScrollText,
  BookOpen,
  Stethoscope,
  HeartPulse,
  GraduationCap,
  Microscope,
  Award
};

export default function AcademicProgrammes({ programmes }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".acad-header-animate", {
        y: 18,
        opacity: 0.25,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".acad-header",
          start: "top 95%",
          once: true
        }
      });

      gsap.from(".acad-programme-card", {
        y: 20,
        scale: 0.97,
        opacity: 0.2,
        duration: 0.48,
        stagger: 0.06,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".acad-programmes-grid",
          start: "top 94%",
          once: true
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="services-academic-section"
      aria-labelledby="academic-programmes-heading"
    >
      <div className="container">
        <div className="acad-layout">
          {/* Left Column: 3D Academic Visual */}
          <div className="acad-visual-col">
            <div className="acad-visual-card">
              <div className="acad-visual-float">
                <img
                  src="/images/services/academic-programmes.svg"
                  alt="3D illustration of a graduation cap, open scholarly book, and rolled diploma representing international academic pathways"
                  loading="lazy"
                  decoding="async"
                  className="acad-visual-img"
                />
              </div>

              <div className="acad-floating-badge acad-badge-top" aria-hidden="true">
                <GraduationCap size={18} className="text-gold-accent" />
                <span>Global Study Levels</span>
              </div>
            </div>
          </div>

          {/* Right Column: Heading & Interactive Programme Cards */}
          <div className="acad-content-col">
            <div className="acad-header">
              <div className="services-eyebrow-pill acad-header-animate">
                <GraduationCap size={14} aria-hidden="true" />
                <span>ACADEMIC PROGRAMMES</span>
              </div>

              <h2 id="academic-programmes-heading" className="services-section-heading acad-header-animate">
                Find Your <span className="text-gold-accent">Academic Path.</span>
              </h2>

              <p className="services-section-subtext acad-header-animate">
                Explore international education pathways suited to your academic ambitions and future goals.
              </p>
            </div>

            <div className="acad-programmes-grid">
              {programmes.map((prog) => {
                const IconComponent = iconMap[prog.iconName] || GraduationCap;
                return (
                  <div key={prog.id} className="acad-programme-card">
                    <div className="acad-programme-icon" aria-hidden="true">
                      <IconComponent size={20} />
                    </div>
                    <div className="acad-programme-text">
                      <h3 className="acad-programme-title">{prog.title}</h3>
                      <span className="acad-programme-tag">{prog.tag}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
