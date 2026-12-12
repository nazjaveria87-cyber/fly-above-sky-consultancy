import React from "react";

export default function DestinationPagination({
  destinations,
  activeIndex,
  onSelect
}) {
  return (
    <div
      className="cf-pagination"
      role="tablist"
      aria-label="Choose study destination"
    >
      {destinations.map((dest, idx) => {
        const isActive = idx === activeIndex;
        return (
          <button
            key={dest.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`Show ${dest.name}`}
            onClick={() => onSelect(idx)}
            className={`cf-dot ${isActive ? "active" : ""}`}
          />
        );
      })}
    </div>
  );
}
