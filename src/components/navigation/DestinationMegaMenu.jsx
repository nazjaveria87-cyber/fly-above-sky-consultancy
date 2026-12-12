import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Globe2, X, ArrowRight } from "lucide-react";
import DestinationCoverflow from "./DestinationCoverflow";

export default function DestinationMegaMenu({
  isOpen,
  destinations,
  onClose,
  onMouseEnter,
  onMouseLeave
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose({ restoreFocus: true });
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <div
      id="destinations-mega-menu"
      className={`dest-mega-menu ${isOpen ? "open" : ""}`}
      role="dialog"
      aria-modal="false"
      aria-label="Explore Study Destinations"
      aria-hidden={!isOpen}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      {/* Subtle hover bridge between sticky navbar trigger and mega menu */}
      <div className="dest-mega-hover-bridge" aria-hidden="true" />

      <div className="dest-mega-ambient" aria-hidden="true" />

      {/* Compact Mega Menu Header */}
      <div className="dest-mega-header">
        <div className="dest-mega-header-text">
          <div className="dest-mega-eyebrow">
            <Globe2 size={14} className="dest-mega-globe-icon" aria-hidden="true" />
            <span>EXPLORE THE WORLD</span>
          </div>
          <h2 className="dest-mega-title">Where Will Your Dreams Take You?</h2>
          <p className="dest-mega-subtitle">
            Discover your next international education destination.
          </p>
        </div>

        <button
          ref={closeBtnRef}
          type="button"
          onClick={() => onClose({ restoreFocus: true })}
          className="dest-mega-close-btn"
          aria-label="Close destinations menu"
          tabIndex={isOpen ? 0 : -1}
        >
          <X size={19} aria-hidden="true" />
        </button>
      </div>

      {/* True 3D Perspective Coverflow Carousel */}
      <DestinationCoverflow
        destinations={destinations}
        isOpen={isOpen}
        onNavigate={() => onClose({ restoreFocus: false })}
      />

      {/* Footer CTA: View All Destinations */}
      <div className="dest-mega-footer">
        <Link
          to="/destinations"
          onClick={() => onClose({ restoreFocus: false })}
          className="dest-mega-view-all-btn"
          tabIndex={isOpen ? 0 : -1}
        >
          <span>View All Destinations</span>
          <ArrowRight size={16} className="dest-mega-view-all-arrow" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
