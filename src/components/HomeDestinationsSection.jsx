import React from "react";
import { Link } from "react-router-dom";
import { Globe2, ArrowRight, MapPin } from "lucide-react";
import CountryFlag from "./CountryFlag";
import RevealOnScroll from "./RevealOnScroll";
import { CENTRAL_DESTINATIONS } from "../data/destinationsConfig";

export default function HomeDestinationsSection() {
  return (
    <section className="section section-bg-light home-destinations-section" id="destinations">
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-badge">
              <Globe2 size={14} aria-hidden="true" />
              <span>Study Destinations</span>
            </div>
            <h2 className="section-title">
              Explore Our Global <span className="text-gold">Study Destinations</span>
            </h2>
            <p className="section-subtitle">
              Discover seven dynamic international education destinations tailored to your academic ambitions and global goals.
            </p>
          </div>
        </RevealOnScroll>

        <div className="home-destinations-grid home-destinations-grid-7">
          {CENTRAL_DESTINATIONS.map((dest, idx) => (
            <RevealOnScroll
              key={dest.id}
              delay={(idx % 3) * 80}
              direction="up"
              className={dest.isFeaturedWide ? "home-dest-wide-span" : ""}
            >
              <article
                id={dest.homeAnchorId}
                className={`home-dest-card home-dest-card-3d ${
                  dest.isFeaturedWide ? "home-dest-card-wide" : ""
                }`}
              >
                <div className="home-dest-media">
                  <img
                    src={dest.image}
                    alt={dest.imageAlt}
                    className="home-dest-img"
                    style={{ objectPosition: dest.objectPosition || "center center" }}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="home-dest-overlay" aria-hidden="true" />

                  <div className="home-dest-top-bar">
                    <span className="home-dest-flag-pill">
                      <CountryFlag country={dest.id} size={22} />
                      <span>{dest.name}</span>
                    </span>

                    <span className="home-dest-region-pill">
                      <MapPin size={12} aria-hidden="true" />
                      <span>{dest.regionLabel}</span>
                    </span>
                  </div>

                  <div className="home-dest-media-title">
                    <h3>{dest.heading}</h3>
                  </div>
                </div>

                <div className="home-dest-body">
                  <p className="home-dest-desc">{dest.homeDescription}</p>

                  <div className="home-dest-actions">
                    <Link
                      to={dest.route}
                      className="btn btn-primary home-dest-explore-btn"
                    >
                      <span>Explore Destination</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
