import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Info } from "lucide-react";
import DestinationBenefitPanel from "./DestinationBenefitPanel";
import { BENEFITS_DISCLAIMER } from "../../data/destinationPagesData";

gsap.registerPlugin(ScrollTrigger);

export default function ExpandingBenefitsAccordion({ destination }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  // Reset default open panel to 0 when navigating between destination pages
  useEffect(() => {
    queueMicrotask(() => setActiveIndex(0));
  }, [destination.id]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".dest-benefits-header-reveal", {
        y: 18,
        opacity: 0.25,
        duration: 0.5,
        stagger: 0.07,
        ease: "power2.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".dest-benefits-header",
          start: "top 92%",
          once: true,
          invalidateOnRefresh: true
        }
      });

      gsap.from(".dest-benefit-panel", {
        y: 20,
        opacity: 0.25,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out",
        immediateRender: false,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".dest-benefits-accordion",
          start: "top 92%",
          once: true,
          invalidateOnRefresh: true
        }
      });
    }, section);

    return () => ctx.revert();
  }, [destination.id]);

  return (
    <section
      ref={sectionRef}
      className="dest-benefits-section"
      aria-labelledby="dest-benefits-heading"
    >
      <div className="container">
        <div className="dest-benefits-header">
          <div className="dest-section-eyebrow dest-benefits-header-reveal">
            <Sparkles size={14} aria-hidden="true" />
            <span>DISCOVER YOUR OPPORTUNITIES</span>
          </div>

          <h2 id="dest-benefits-heading" className="dest-benefits-heading dest-benefits-header-reveal">
            Why Study in <span className="text-gold-accent">{destination.name}?</span>
          </h2>

          <p className="dest-benefits-subtext dest-benefits-header-reveal">
            Explore the educational opportunities, scholarship benefits, and academic pathways available for international students.
          </p>
        </div>

        <div
          className="dest-benefits-accordion"
          role="region"
          aria-label={`Study and scholarship benefits in ${destination.name}`}
        >
          {destination.benefits.map((benefit, idx) => (
            <DestinationBenefitPanel
              key={benefit.number}
              benefit={benefit}
              index={idx}
              isActive={activeIndex === idx}
              onActivate={setActiveIndex}
            />
          ))}
        </div>

        <p className="dest-benefits-disclaimer">
          <Info size={14} aria-hidden="true" />
          <span>{BENEFITS_DISCLAIMER}</span>
        </p>
      </div>
    </section>
  );
}
