import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CountryFlag from "../CountryFlag";

export default function DestinationCard({
  destination,
  offset,
  isMobile = false,
  onSelectCenter,
  onNavigate,
  canNavigate
}) {
  const [hoverTilt, setHoverTilt] = useState({ rx: 0, ry: 0 });
  const isActive = offset === 0;
  const absOffset = Math.abs(offset);

  const handlePointerMove = (e) => {
    if (!isActive || isMobile || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setHoverTilt({
      rx: Number((-ny * 7).toFixed(2)),
      ry: Number((nx * 7).toFixed(2))
    });
  };

  const handlePointerLeave = () => {
    if (hoverTilt.rx !== 0 || hoverTilt.ry !== 0) {
      setHoverTilt({ rx: 0, ry: 0 });
    }
  };

  // Compute CSS custom-property-driven 3D Coverflow position & depth
  let tx = "0px";
  let tz = "0px";
  let ry = "0deg";
  let scale = 1;
  let zIndex = 50;
  let opacity = 1;
  let brightness = 1;
  let visibilityClass = "is-center";

  if (absOffset === 1) {
    tx = offset > 0 ? "var(--cf-step-1)" : "calc(var(--cf-step-1) * -1)";
    tz = "-95px";
    ry = offset > 0 ? "-26deg" : "26deg";
    scale = isMobile ? 0.8 : 0.85;
    zIndex = 40;
    opacity = isMobile ? 0.88 : 0.96;
    brightness = 0.82;
    visibilityClass = "is-near";
  } else if (absOffset === 2) {
    tx = offset > 0 ? "var(--cf-step-2)" : "calc(var(--cf-step-2) * -1)";
    tz = "-195px";
    ry = offset > 0 ? "-38deg" : "38deg";
    scale = 0.7;
    zIndex = 30;
    opacity = isMobile ? 0 : 0.86;
    brightness = 0.64;
    visibilityClass = "is-outer";
  } else if (absOffset >= 3) {
    tx = offset > 0 ? "var(--cf-step-3)" : "calc(var(--cf-step-3) * -1)";
    tz = "-290px";
    ry = offset > 0 ? "-46deg" : "46deg";
    scale = 0.56;
    zIndex = 20;
    opacity = 0;
    brightness = 0.5;
    visibilityClass = "is-hidden";
  }

  const cardStyle = {
    transform: `translate3d(${tx}, 0, ${tz}) rotateY(${
      isActive ? `${hoverTilt.ry}deg` : ry
    }) rotateX(${isActive ? `${hoverTilt.rx}deg` : "0deg"}) scale(${scale})`,
    zIndex,
    opacity,
    filter: `brightness(${brightness})`
  };

  const handleCardClick = (e) => {
    if (!canNavigate()) {
      e.preventDefault();
      return;
    }
    if (!isActive) {
      e.preventDefault();
      onSelectCenter();
    }
  };

  return (
    <article
      style={cardStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleCardClick}
      className={`cf-card ${visibilityClass} ${isActive ? "active" : ""}`}
      aria-hidden={opacity === 0}
    >
      <img
        src={destination.image}
        alt={destination.imageAlt}
        loading="eager"
        decoding="async"
        style={{ objectPosition: destination.objectPosition || "center center" }}
        className="cf-card-img"
        draggable={false}
      />

      <div className="cf-card-overlay" aria-hidden="true" />

      <div className="cf-card-top">
        <span className="cf-flag-pill">
          <CountryFlag country={destination.id} size={isMobile ? 17 : 20} />
          <span>{destination.name}</span>
        </span>
      </div>

      <div className="cf-card-body">
        <h3 className="cf-card-heading">{destination.heading}</h3>

        {isActive && (
          <>
            <p className="cf-card-desc">{destination.description}</p>
            <Link
              to={destination.route}
              onClick={(e) => {
                if (!canNavigate()) {
                  e.preventDefault();
                  return;
                }
                if (onNavigate) onNavigate();
              }}
              className="cf-card-cta"
            >
              <span>{destination.ctaLabel}</span>
              <ArrowRight size={15} className="cf-card-cta-arrow" aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </article>
  );
}
