import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Share2, Clock } from "lucide-react";
import SocialMediaScene3D from "./SocialMediaScene3D";
import { SOCIAL_PLATFORMS } from "../../config/contactConfig";

gsap.registerPlugin(ScrollTrigger);

function PlatformIcon({ id }) {
  if (id === "facebook") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    );
  }
  if (id === "instagram") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .592.045.87.134V9.4a6.34 6.34 0 0 0-.87-.06A6.34 6.34 0 0 0 3 15.68a6.34 6.34 0 0 0 10.82 4.48c.36-.36.67-.77.92-1.22V10.2a8.27 8.27 0 0 0 4.85 1.55v-3.5a4.84 4.84 0 0 1 0-.02z" />
    </svg>
  );
}

export default function SocialMediaSection() {
  const sectionRef = useRef(null);
  const [hoveredPlatform, setHoveredPlatform] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".social-header-reveal", {
        y: 20,
        opacity: 0.2,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".social-section-header",
          start: "top 92%",
          once: true
        }
      });

      gsap.from(".social-platform-card", {
        y: 24,
        opacity: 0.2,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".social-cards-stack",
          start: "top 92%",
          once: true
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="contact-social-section"
      aria-labelledby="social-connection-heading"
    >
      <div className="container">
        <div className="social-section-header">
          <div className="contact-eyebrow-pill social-header-reveal">
            <Share2 size={14} aria-hidden="true" />
            <span>BE PART OF OUR COMMUNITY</span>
          </div>

          <h2 id="social-connection-heading" className="contact-social-heading social-header-reveal">
            Stay Connected.{" "}
            <span className="text-gold-accent">Stay Inspired.</span>
          </h2>

          <p className="contact-social-subtext social-header-reveal">
            Discover scholarship updates, visa guidance, international opportunities, and helpful information through our official social media platforms.
          </p>
        </div>

        <div className="contact-social-grid">
          {/* Left: Interactive 3D Smartphone & Floating Social Badges */}
          <div className="contact-social-visual-col">
            <SocialMediaScene3D
              hoveredPlatform={hoveredPlatform}
              sectionTriggerRef={sectionRef}
            />
          </div>

          {/* Right: Three Interactive Platform Cards */}
          <div className="social-cards-stack">
            {SOCIAL_PLATFORMS.map((platform) => {
              const cardContent = (
                <>
                  <div className={`social-card-icon-wrap social-icon-${platform.id}`}>
                    <PlatformIcon id={platform.id} />
                  </div>

                  <div className="social-card-body">
                    <div className="social-card-title-row">
                      <h3 className="social-card-title">{platform.name}</h3>
                      {!platform.isVerified && (
                        <span className="social-pending-badge">
                          <Clock size={12} aria-hidden="true" />
                          <span>Official link pending</span>
                        </span>
                      )}
                    </div>
                    <p className="social-card-desc">{platform.supportingText}</p>
                  </div>

                  <div className="social-card-cta">
                    <span>{platform.ctaLabel}</span>
                    <ArrowUpRight size={17} className="social-card-arrow" aria-hidden="true" />
                  </div>
                </>
              );

              if (platform.isVerified && platform.url) {
                return (
                  <a
                    key={platform.id}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-platform-card is-linked"
                    aria-label={`${platform.name} — ${platform.ctaLabel} (opens in a new tab)`}
                    onMouseEnter={() => setHoveredPlatform(platform.id)}
                    onMouseLeave={() => setHoveredPlatform(null)}
                    onFocus={() => setHoveredPlatform(platform.id)}
                    onBlur={() => setHoveredPlatform(null)}
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <div
                  key={platform.id}
                  className="social-platform-card is-pending"
                  onMouseEnter={() => setHoveredPlatform(platform.id)}
                  onMouseLeave={() => setHoveredPlatform(null)}
                  title={platform.completionNote}
                >
                  {cardContent}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
