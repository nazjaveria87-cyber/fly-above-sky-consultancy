import React from "react";

/**
 * Crisp SVG country/region flags that render consistently across Windows, macOS, and mobile browsers.
 */
export default function CountryFlag({ country, size = 22, className = "" }) {
  const key = (country || "").toLowerCase().trim();
  const width = size;
  const height = Math.round(size * 0.72);
  const sharedStyle = {
    borderRadius: "3px",
    flexShrink: 0,
    boxShadow: "0 1px 3px rgba(0,0,0,0.2)"
  };

  if (key === "italy") {
    return (
      <svg width={width} height={height} viewBox="0 0 30 20" className={className} aria-hidden="true" style={sharedStyle}>
        <rect width="10" height="20" x="0" y="0" fill="#009246" />
        <rect width="10" height="20" x="10" y="0" fill="#FFFFFF" />
        <rect width="10" height="20" x="20" y="0" fill="#CE2B37" />
      </svg>
    );
  }

  if (key === "china") {
    return (
      <svg width={width} height={height} viewBox="0 0 30 20" className={className} aria-hidden="true" style={sharedStyle}>
        <rect width="30" height="20" fill="#DE2910" />
        <polygon points="5,2.2 5.9,5 8.8,5 6.4,6.7 7.3,9.4 5,7.7 2.7,9.4 3.6,6.7 1.2,5 4.1,5" fill="#FFDE00" />
        <circle cx="10.5" cy="2.6" r="0.85" fill="#FFDE00" />
        <circle cx="12.2" cy="4.6" r="0.85" fill="#FFDE00" />
        <circle cx="12.2" cy="7.2" r="0.85" fill="#FFDE00" />
        <circle cx="10.5" cy="9.2" r="0.85" fill="#FFDE00" />
      </svg>
    );
  }

  if (key === "dubai" || key === "uae") {
    return (
      <svg width={width} height={height} viewBox="0 0 30 20" className={className} aria-hidden="true" style={sharedStyle}>
        <rect width="22" height="6.67" x="8" y="0" fill="#00732F" />
        <rect width="22" height="6.67" x="8" y="6.67" fill="#FFFFFF" />
        <rect width="22" height="6.67" x="8" y="13.33" fill="#000000" />
        <rect width="8" height="20" x="0" y="0" fill="#FF0000" />
      </svg>
    );
  }

  if (key === "qatar") {
    return (
      <svg width={width} height={height} viewBox="0 0 30 20" className={className} aria-hidden="true" style={sharedStyle}>
        <rect width="30" height="20" fill="#8D1B3D" />
        <polygon
          points="0,0 9,0 11,1.1 9,2.2 11,3.3 9,4.4 11,5.5 9,6.6 11,7.7 9,8.8 11,10 9,11.1 11,12.2 9,13.3 11,14.4 9,15.5 11,16.6 9,17.7 11,18.8 9,20 0,20"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (key === "saudi-arabia" || key === "saudi arabia") {
    return (
      <svg width={width} height={height} viewBox="0 0 30 20" className={className} aria-hidden="true" style={sharedStyle}>
        <rect width="30" height="20" fill="#006C35" />
        <rect x="7" y="6.2" width="16" height="2.2" rx="1" fill="#FFFFFF" opacity="0.92" />
        <rect x="9.5" y="9.4" width="11" height="1.6" rx="0.8" fill="#FFFFFF" opacity="0.85" />
        <rect x="7" y="13.2" width="15.5" height="1.5" rx="0.75" fill="#FFFFFF" />
        <polygon points="22.5,12.4 24.4,13.95 22.5,15.5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key === "turkey") {
    return (
      <svg width={width} height={height} viewBox="0 0 30 20" className={className} aria-hidden="true" style={sharedStyle}>
        <rect width="30" height="20" fill="#E30A17" />
        <circle cx="11.5" cy="10" r="5" fill="#FFFFFF" />
        <circle cx="12.9" cy="10" r="4" fill="#E30A17" />
        <polygon points="18.2,7.5 18.8,9.3 20.7,9.3 19.2,10.4 19.7,12.2 18.2,11.1 16.7,12.2 17.2,10.4 15.7,9.3 17.6,9.3" fill="#FFFFFF" />
      </svg>
    );
  }

  if (key === "europe") {
    return (
      <svg width={width} height={height} viewBox="0 0 30 20" className={className} aria-hidden="true" style={sharedStyle}>
        <rect width="30" height="20" fill="#003399" />
        <circle cx="15" cy="4.2" r="0.9" fill="#FFCC00" />
        <circle cx="17.9" cy="5" r="0.9" fill="#FFCC00" />
        <circle cx="20" cy="7.1" r="0.9" fill="#FFCC00" />
        <circle cx="20.8" cy="10" r="0.9" fill="#FFCC00" />
        <circle cx="20" cy="12.9" r="0.9" fill="#FFCC00" />
        <circle cx="17.9" cy="15" r="0.9" fill="#FFCC00" />
        <circle cx="15" cy="15.8" r="0.9" fill="#FFCC00" />
        <circle cx="12.1" cy="15" r="0.9" fill="#FFCC00" />
        <circle cx="10" cy="12.9" r="0.9" fill="#FFCC00" />
        <circle cx="9.2" cy="10" r="0.9" fill="#FFCC00" />
        <circle cx="10" cy="7.1" r="0.9" fill="#FFCC00" />
        <circle cx="12.1" cy="5" r="0.9" fill="#FFCC00" />
      </svg>
    );
  }

  return null;
}
