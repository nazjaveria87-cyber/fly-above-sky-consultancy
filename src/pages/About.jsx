import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Award, Globe, GraduationCap, Quote, ShieldCheck } from "lucide-react";
import SEOHead from "../components/SEOHead";
import RevealOnScroll from "../components/RevealOnScroll";
import {
  ABOUT_HERO_CONTENT,
  ABOUT_IMAGES,
  LEADERSHIP_PROFILES,
  VISION_MISSION_CARDS,
} from "../data/aboutData";
import "../styles/about.css";

/**
 * Reusable leadership portrait frame with smooth reveal animation and
 * an inline executive monogram fallback if an image fails to load.
 */
function LeadershipPortrait({ profile, reversed = false }) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="about-portrait-stage about-image-reveal">
      <div
        className={`about-portrait-backdrop ${reversed ? "about-portrait-backdrop--reversed" : ""}`}
        aria-hidden="true"
      />
      <div
        className={`about-portrait-corner-accent ${reversed ? "about-portrait-corner-accent--right" : ""}`}
        aria-hidden="true"
      />

      <div className="about-portrait-frame">
        {hasError ? (
          <div className="about-portrait-fallback" role="img" aria-label={profile.imageAlt}>
            <div className="about-portrait-fallback-circle">{profile.initials}</div>
          </div>
        ) : (
          <img
            src={profile.image}
            alt={profile.imageAlt}
            className="about-portrait-img"
            loading="lazy"
            onError={() => setHasError(true)}
          />
        )}

        <div className="about-portrait-caption-bar">
          <div>
            <div className="about-portrait-caption-name">{profile.name}</div>
            <div className="about-portrait-caption-role">{profile.designation}</div>
          </div>
          <div className="about-portrait-caption-seal" aria-hidden="true">
            <Award size={20} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function About() {
  const heroMediaRef = useRef(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  // Subtle scroll parallax for the hero backdrop, disabled under reduced motion
  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return undefined;

    let rafId = null;
    const updateParallax = () => {
      rafId = null;
      if (!heroMediaRef.current) return;
      const offset = Math.min(window.scrollY * 0.18, 90);
      heroMediaRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const { ceo, chairman } = LEADERSHIP_PROFILES;

  return (
    <div className="about-page">
      <SEOHead
        title="About Us | Dedicated International Education Mentorship"
        description="Learn about Fly Above Sky Consultancy, our leadership team, vision, mission, and commitment to guiding students toward world-ranked universities and scholarships in Italy and China."
        keywords="About Fly Above Sky Consultancy, Dr Rifat CEO, Zain ul Abiden Chairman, Education Consultants, Italy and China Scholarships"
      />

      {/* 1. Animated About Hero Section */}
      <section className="about-hero" aria-labelledby="about-hero-heading">
        <div className="about-hero-media" ref={heroMediaRef} aria-hidden="true">
          {!heroImgFailed && (
            <img
              src={ABOUT_IMAGES.heroBackground}
              alt=""
              className="about-hero-bg-img"
              onError={() => setHeroImgFailed(true)}
            />
          )}
        </div>
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-grid" aria-hidden="true" />
        <div className="about-hero-orb about-hero-orb--one" aria-hidden="true" />
        <div className="about-hero-orb about-hero-orb--two" aria-hidden="true" />

        <div className="container about-hero-container">
          <div className="about-hero-inner">
            <nav className="about-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span className="about-breadcrumb-sep" aria-hidden="true">/</span>
              <span>About Us</span>
            </nav>

            <h1 id="about-hero-heading" className="about-hero-title">
              About{" "}
              <span className="about-hero-title-accent">Fly Above Sky</span>{" "}
              Consultancy
            </h1>

            <div className="about-hero-underline-wrap" aria-hidden="true">
              <span className="about-hero-underline" />
              <span className="about-hero-underline-dot" />
            </div>

            <p className="about-hero-description">{ABOUT_HERO_CONTENT.description}</p>
          </div>
        </div>

        <div className="about-hero-bottom-bar" aria-hidden="true" />
      </section>

      {/* 2. CEO Message Section – Dr Rifat */}
      <section
        className="about-leadership-section about-leadership-section--ceo"
        aria-labelledby="ceo-message-heading"
      >
        <div className="about-bg-shape about-bg-shape--dots about-bg-shape--dots-ceo" aria-hidden="true" />
        <div className="about-bg-shape about-bg-shape--ring about-bg-shape--ring-ceo" aria-hidden="true" />

        <div className="container">
          <div className="about-leadership-grid">
            <RevealOnScroll direction="left" delay={60} className="about-portrait-col">
              <LeadershipPortrait profile={ceo} />
            </RevealOnScroll>

            <RevealOnScroll direction="right" delay={140}>
              <article className="about-message-card about-message-card--ceo">
                <div className="about-quote-mark" aria-hidden="true">
                  <Quote size={54} strokeWidth={1.5} />
                </div>

                <div className="about-role-label">
                  <ShieldCheck size={14} />
                  <span id="ceo-message-heading">{ceo.label}</span>
                </div>

                <div className="about-gold-rule" aria-hidden="true">
                  <span className="about-gold-rule-line" />
                  <span className="about-gold-rule-dot" />
                </div>

                <h2 className="about-ceo-headline">
                  <strong>{ceo.headline}</strong>
                </h2>

                <div className="about-message-body">
                  {ceo.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="about-message-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="about-closing-callout">{ceo.closingLine}</div>

                <div className="about-signature-block">
                  <div>
                    <div className="about-signature-name">
                      <strong>{ceo.name}</strong>
                    </div>
                    <div className="about-signature-title">{ceo.designation}</div>
                  </div>
                  <div className="about-signature-crest">
                    <Award size={15} className="text-gold" />
                    <span>{ceo.company}</span>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 3. Chairman Message Section – Zain ul Abiden */}
      <section
        className="about-leadership-section about-leadership-section--chairman"
        aria-labelledby="chairman-message-heading"
      >
        <div
          className="about-bg-shape about-bg-shape--dots about-bg-shape--dots-chairman"
          aria-hidden="true"
        />
        <div
          className="about-bg-shape about-bg-shape--ring about-bg-shape--ring-chairman"
          aria-hidden="true"
        />

        <div className="container">
          <div className="about-leadership-grid about-leadership-grid--reversed">
            <RevealOnScroll direction="left" delay={80}>
              <article className="about-message-card about-message-card--chairman">
                <div className="about-quote-mark" aria-hidden="true">
                  <Quote size={54} strokeWidth={1.5} />
                </div>

                <div className="about-role-label">
                  <Award size={14} />
                  <h2 id="chairman-message-heading" style={{ fontSize: "inherit", fontWeight: "inherit" }}>
                    {chairman.label}
                  </h2>
                </div>

                <div className="about-gold-rule" aria-hidden="true">
                  <span className="about-gold-rule-line" />
                  <span className="about-gold-rule-dot" />
                </div>

                <p className="about-salutation">{chairman.salutation}</p>

                <div className="about-message-body">
                  {chairman.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="about-message-paragraph">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="about-closing-callout">
                  <strong>{chairman.highlightQuote}</strong>
                </div>

                <p className="about-signoff">{chairman.signOff}</p>

                <div className="about-signature-block">
                  <div>
                    <div className="about-signature-name">
                      <strong>{chairman.name}</strong>
                    </div>
                    <div className="about-signature-title">{chairman.designation}</div>
                    <div className="about-signature-company">{chairman.company}</div>
                  </div>
                  <div className="about-signature-crest">
                    <ShieldCheck size={15} className="text-gold" />
                    <span>Executive Leadership</span>
                  </div>
                </div>
              </article>
            </RevealOnScroll>

            <RevealOnScroll direction="right" delay={140} className="about-portrait-col">
              <LeadershipPortrait profile={chairman} reversed />
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 4. Our Vision and Our Mission Cards */}
      <section className="about-vm-section" aria-labelledby="vision-mission-heading">
        <img
          src={ABOUT_IMAGES.visionMissionBackground}
          alt=""
          className="about-vm-bg-img"
          loading="lazy"
          aria-hidden="true"
        />
        <div className="about-vm-bg-overlay" aria-hidden="true" />

        <div className="container about-vm-container">
          <RevealOnScroll direction="up">
            <header className="about-vm-header">
              <div className="about-vm-badge">
                <Globe size={14} />
                <span>Our Purpose &amp; Direction</span>
              </div>
              <h2 id="vision-mission-heading" className="about-vm-title">
                Guided by <span>Vision</span>, Driven by <span>Mission</span>
              </h2>
            </header>
          </RevealOnScroll>

          <div className="about-vm-grid">
            {/* Card 1: Our Vision */}
            <RevealOnScroll direction="up" delay={90}>
              <article className="about-vm-card about-vm-card--vision">
                <div className="about-vm-card-accent-bar" aria-hidden="true" />
                <div className="about-vm-card-glow" aria-hidden="true" />

                <div className="about-vm-card-top">
                  <div className="about-vm-icon-box" aria-hidden="true">
                    <Globe size={34} strokeWidth={1.9} />
                  </div>
                  <span className="about-vm-index">01</span>
                </div>

                <h3 className="about-vm-card-title">{VISION_MISSION_CARDS.vision.heading}</h3>
                <div className="about-vm-card-rule" aria-hidden="true" />
                <p className="about-vm-card-desc">{VISION_MISSION_CARDS.vision.description}</p>
              </article>
            </RevealOnScroll>

            {/* Card 2: Our Mission */}
            <RevealOnScroll direction="up" delay={210}>
              <article className="about-vm-card about-vm-card--mission">
                <div className="about-vm-card-accent-bar" aria-hidden="true" />
                <div className="about-vm-card-glow" aria-hidden="true" />

                <div className="about-vm-card-top">
                  <div className="about-vm-icon-box" aria-hidden="true">
                    <GraduationCap size={34} strokeWidth={1.9} />
                  </div>
                  <span className="about-vm-index">02</span>
                </div>

                <h3 className="about-vm-card-title">{VISION_MISSION_CARDS.mission.heading}</h3>
                <div className="about-vm-card-rule" aria-hidden="true" />
                <p className="about-vm-card-desc">{VISION_MISSION_CARDS.mission.description}</p>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </section>
    </div>
  );
}
