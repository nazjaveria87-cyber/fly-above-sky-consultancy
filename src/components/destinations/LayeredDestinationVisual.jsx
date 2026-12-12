import React from "react";

export default function LayeredDestinationVisual({
  destination,
  bgLayerRef,
  typoLayerRef,
  fgLayerRef,
  supportLayerRef
}) {
  const layout = destination.heroLayout || {};
  const fgStyle = {
    "--hero-fg-max-w": layout.fgMaxWidth || "min(92vw, 900px)",
    "--hero-fg-max-h": layout.fgMaxHeight || "68%",
    "--hero-fg-mobile-max-h": layout.fgMobileMaxHeight || "56%",
    objectPosition: layout.fgObjectPosition || "center bottom"
  };

  return (
    <>
      {/* Layer 01: Cinematic Atmospheric Background Sky & Horizon */}
      <div ref={bgLayerRef} className="dest-hero-bg-layer">
        <img
          src={destination.heroBg}
          alt={destination.heroAlt}
          className="dest-hero-bg-img"
          style={{ objectPosition: layout.bgPosition || "center center" }}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="dest-hero-sky-wash" aria-hidden="true" />
      </div>

      {/* Layer 02: Small "STUDY IN" label + Oversized Condensed Country Typography */}
      <div ref={typoLayerRef} className="dest-hero-typo-layer">
        <span className="dest-hero-study-label">STUDY IN</span>
        <h1
          className={`dest-hero-country-title ${
            destination.isLongTitle ? "is-long-title" : ""
          }`}
        >
          {destination.displayHeading}
        </h1>
      </div>

      {/* Layer 03: Transparent Foreground Architectural Landmark Cutout */}
      <div ref={fgLayerRef} className="dest-hero-fg-layer" aria-hidden="true">
        <img
          src={destination.heroFg}
          alt=""
          className="dest-hero-fg-img"
          style={fgStyle}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </div>

      {/* Layer 04: Atmospheric Bottom Scrim & Dedicated Bottom Bar */}
      <div className="dest-hero-atmosphere-scrim" aria-hidden="true" />
      <div ref={supportLayerRef} className="dest-hero-bottom-bar">
        <p className="dest-hero-supporting-line">{destination.supportingLine}</p>
        <div className="dest-hero-scroll-cue" aria-hidden="true">
          <span className="dest-hero-scroll-line" />
          <span>Scroll</span>
        </div>
      </div>
    </>
  );
}
