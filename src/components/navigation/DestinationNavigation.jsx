import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function DestinationNavigation({ onPrev, onNext, isMobile = false }) {
  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className={`cf-nav-btn cf-nav-prev ${isMobile ? "is-mobile" : ""}`}
        aria-label="Previous destination"
      >
        <ChevronLeft size={isMobile ? 18 : 22} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className={`cf-nav-btn cf-nav-next ${isMobile ? "is-mobile" : ""}`}
        aria-label="Next destination"
      >
        <ChevronRight size={isMobile ? 18 : 22} aria-hidden="true" />
      </button>
    </>
  );
}
