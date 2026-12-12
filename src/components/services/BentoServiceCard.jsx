import React, { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function BentoServiceCard({ service, onExplore }) {
  const cardRef = useRef(null);
  const triggerBtnRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState(undefined);

  const handlePointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const y = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

    const rotateY = (x * 7).toFixed(2);
    const rotateX = (-y * 7).toFixed(2);

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
    });
  };

  const handlePointerLeave = () => {
    setTiltStyle(undefined);
  };

  const handleExploreClick = () => {
    onExplore(service, triggerBtnRef.current);
  };

  const isBanner = service.theme === "banner";

  return (
    <article
      ref={cardRef}
      style={tiltStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`bento-service-card bento-theme-${service.theme} ${service.gridClass}`}
    >
      <div className="bento-card-glow" aria-hidden="true" />

      <div className={`bento-card-inner ${isBanner ? "bento-card-inner-banner" : ""}`}>
        <div className="bento-card-content">
          <div className="bento-card-meta">
            <span className="bento-service-number">{service.number}</span>
            <span className="bento-service-category">{service.category}</span>
          </div>

          <h3 className="bento-service-title">{service.title}</h3>
          <p className="bento-service-desc">{service.shortDescription}</p>

          <div className="bento-card-footer">
            <button
              ref={triggerBtnRef}
              type="button"
              onClick={handleExploreClick}
              className="bento-explore-btn"
            >
              <span>Explore Service</span>
              <span className="bento-explore-arrow" aria-hidden="true">
                <ArrowRight size={16} />
              </span>
            </button>
          </div>
        </div>

        <div className="bento-card-visual">
          <div className="bento-visual-float">
            <img
              src={service.image}
              alt={service.imageAlt}
              loading="lazy"
              decoding="async"
              className="bento-visual-img"
            />
          </div>
        </div>
      </div>
    </article>
  );
}
