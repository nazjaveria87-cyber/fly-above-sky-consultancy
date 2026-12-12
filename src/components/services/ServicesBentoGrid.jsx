import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Layers } from "lucide-react";
import BentoServiceCard from "./BentoServiceCard";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesBentoGrid({ services, onSelectService }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".bento-header-animate", {
        y: 18,
        opacity: 0.25,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".bento-section-header",
          start: "top 95%",
          once: true
        }
      });

      gsap.from(".bento-service-card", {
        y: 24,
        scale: 0.98,
        opacity: 0.2,
        duration: 0.55,
        stagger: { amount: 0.4, from: "start" },
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".services-bento-grid",
          start: "top 94%",
          once: true
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services-bento-grid"
      ref={sectionRef}
      className="services-bento-section"
      aria-labelledby="services-bento-heading"
    >
      <div className="container">
        <div className="bento-section-header">
          <div className="services-eyebrow-pill bento-header-animate">
            <Layers size={14} aria-hidden="true" />
            <span>WHAT WE OFFER</span>
          </div>

          <h2 id="services-bento-heading" className="services-section-heading bento-header-animate">
            One Consultancy. <span className="text-gold-accent">Eight Global Solutions.</span>
          </h2>

          <p className="services-section-subtext bento-header-animate">
            Discover professional visa, travel, education, and documentation services designed to support your international journey.
          </p>
        </div>

        <div className="services-bento-grid">
          {services.map((service) => (
            <BentoServiceCard
              key={service.id}
              service={service}
              onExplore={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
