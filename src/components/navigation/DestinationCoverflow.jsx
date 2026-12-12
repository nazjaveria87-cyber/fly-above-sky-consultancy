import React, { useCallback, useEffect, useRef, useState } from "react";
import DestinationCard from "./DestinationCard";
import DestinationNavigation from "./DestinationNavigation";
import DestinationPagination from "./DestinationPagination";

function getCircularOffset(index, activeIndex, total) {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function DestinationCoverflow({
  destinations,
  isOpen = true,
  isMobile = false,
  onNavigate
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStateRef = useRef({
    active: false,
    startX: 0,
    didDrag: false
  });
  const total = destinations.length;

  // Preload destination images when menu opens so transitions never flicker
  useEffect(() => {
    if (!isOpen) return;
    destinations.forEach((d) => {
      const preload = new Image();
      preload.src = d.image;
    });
  }, [isOpen, destinations]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Keyboard ArrowLeft / ArrowRight navigation while open
  useEffect(() => {
    if (!isOpen || isMobile) return undefined;
    const handleKey = (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, isMobile, handlePrev, handleNext]);

  const handlePointerDown = (e) => {
    // Allow button clicks without interfering with arrow controls
    if (e.target.closest(".cf-nav-btn") || e.target.closest(".cf-dot")) return;
    pointerStateRef.current = {
      active: true,
      startX: e.clientX,
      didDrag: false
    };
  };

  const handlePointerMove = (e) => {
    const state = pointerStateRef.current;
    if (!state.active) return;
    const deltaX = e.clientX - state.startX;
    if (Math.abs(deltaX) > 10) {
      state.didDrag = true;
    }
    if (Math.abs(deltaX) >= 48) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
      state.startX = e.clientX;
    }
  };

  const handlePointerEnd = () => {
    pointerStateRef.current.active = false;
    // Reset didDrag right after click bubble finishes
    window.setTimeout(() => {
      pointerStateRef.current.didDrag = false;
    }, 60);
  };

  const canNavigate = useCallback(() => !pointerStateRef.current.didDrag, []);

  return (
    <div
      className={`cf-wrapper ${isMobile ? "is-mobile" : ""}`}
      role="region"
      aria-roledescription="carousel"
      aria-label="Study Destinations 3D Coverflow"
    >
      <div
        className="cf-stage"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onPointerLeave={handlePointerEnd}
      >
        <div className="cf-track">
          {destinations.map((dest, idx) => {
            const offset = getCircularOffset(idx, activeIndex, total);
            return (
              <DestinationCard
                key={dest.id}
                destination={dest}
                offset={offset}
                isMobile={isMobile}
                onSelectCenter={() => setActiveIndex(idx)}
                onNavigate={onNavigate}
                canNavigate={canNavigate}
              />
            );
          })}
        </div>

        <DestinationNavigation
          onPrev={handlePrev}
          onNext={handleNext}
          isMobile={isMobile}
        />
      </div>

      <DestinationPagination
        destinations={destinations}
        activeIndex={activeIndex}
        onSelect={setActiveIndex}
      />
    </div>
  );
}
