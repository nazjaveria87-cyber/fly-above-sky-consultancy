import React from "react";

export default function DestinationBenefitPanel({
  benefit,
  index,
  isActive,
  onActivate
}) {
  return (
    <button
      type="button"
      onMouseEnter={() => onActivate(index)}
      onFocus={() => onActivate(index)}
      onClick={() => onActivate(index)}
      aria-expanded={isActive}
      className={`dest-benefit-panel ${isActive ? "is-active" : "is-inactive"}`}
    >
      <img
        src={benefit.image}
        alt={benefit.imageAlt}
        loading="lazy"
        decoding="async"
        className="dest-benefit-img"
      />

      <div className="dest-benefit-overlay" aria-hidden="true" />

      <div className="dest-benefit-content">
        <span className="dest-benefit-num">{benefit.number}</span>

        <div className="dest-benefit-text-block">
          <h3 className="dest-benefit-title">{benefit.title}</h3>
          <p className="dest-benefit-desc">{benefit.description}</p>
        </div>
      </div>
    </button>
  );
}
