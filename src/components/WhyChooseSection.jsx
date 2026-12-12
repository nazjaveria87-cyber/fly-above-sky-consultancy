import React from "react";
import {
  GraduationCap,
  Plane,
  Globe2,
  Landmark,
  BookOpenCheck,
  Award,
  Compass,
  ShieldCheck,
  Sparkles,
  AlertCircle
} from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

const visualPillars = [
  {
    title: "1-on-1 Mentorship",
    caption: "Tailored guidance for your goals.",
    icon: Compass,
    delay: 80
  },
  {
    title: "Global Destinations",
    caption: "Italy, China, Dubai & Qatar pathways.",
    icon: Globe2,
    delay: 160
  },
  {
    title: "University Admissions",
    caption: "Shortlisting & portal submission help.",
    icon: Landmark,
    delay: 240
  },
  {
    title: "Scholarship Support",
    caption: "DSU & CSC documentation guidance.",
    icon: Award,
    delay: 320
  },
  {
    title: "Visa & Travel Prep",
    caption: "Structured files & pre-departure care.",
    icon: BookOpenCheck,
    delay: 400
  },
  {
    title: "Transparent Ethics",
    caption: "Honest advice built on real criteria.",
    icon: ShieldCheck,
    delay: 480
  }
];

export default function WhyChooseSection() {
  return (
    <section className="section why-choose-section" id="why-choose-us">
      {/* Subtle Animated Background Rings & Flight Dots */}
      <div className="why-bg-decor" aria-hidden="true">
        <div className="why-bg-orb why-bg-orb-1" />
        <div className="why-bg-orb why-bg-orb-2" />
      </div>

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <RevealOnScroll>
          <div className="section-header" style={{ marginBottom: "3rem" }}>
            <div className="section-badge">
              <Sparkles size={14} />
              <span>Fly Above Sky Educational Consultancy</span>
            </div>
            <h2 className="section-title why-main-heading">
              WHY CHOOSE <span className="text-gold">FLY ABOVE SKY?</span>
            </h2>
            <p className="section-subtitle">
              We guide you from your first consultation to your international study journey.
            </p>
          </div>
        </RevealOnScroll>

        {/* Visual Split Showcase */}
        <div className="why-showcase-grid">
          {/* Left: Animated Orbital Illustration & Brand Showcase Card */}
          <RevealOnScroll direction="left" className="why-hero-visual-wrap">
            <div className="why-orbital-card">
              {/* Animated SVG Flight Trajectory */}
              <svg
                className="why-flight-svg"
                viewBox="0 0 420 220"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M28 182 C 110 38, 290 36, 392 142"
                  stroke="rgba(244, 181, 27, 0.35)"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  className="why-flight-path"
                />
                <circle cx="28" cy="182" r="5" fill="#F4B51B" />
                <circle cx="392" cy="142" r="5" fill="#F4B51B" />
              </svg>

              {/* Floating Animated Education & Travel Icons */}
              <div className="why-orbit-stage" aria-hidden="true">
                <div className="why-orbit-ring why-orbit-ring-outer" />
                <div className="why-orbit-ring why-orbit-ring-inner" />

                <div className="why-center-globe">
                  <Globe2 size={46} strokeWidth={1.6} />
                </div>

                <div className="why-float-badge why-float-cap">
                  <GraduationCap size={22} />
                  <span>Degrees</span>
                </div>

                <div className="why-float-badge why-float-plane">
                  <Plane size={22} />
                  <span>Departure</span>
                </div>

                <div className="why-float-badge why-float-uni">
                  <Landmark size={20} />
                  <span>Campuses</span>
                </div>

                <div className="why-float-badge why-float-passport">
                  {/* Custom Passport Illustration Icon */}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="2" width="16" height="20" rx="2" />
                    <circle cx="12" cy="10" r="3.5" />
                    <path d="M8.5 17h7" />
                  </svg>
                  <span>Visa Prep</span>
                </div>
              </div>

              {/* Brand Identity & Tagline */}
              <div className="why-brand-box">
                <div className="why-brand-name">Fly Above Sky Educational Consultancy</div>
                <div className="why-brand-tagline">
                  Your Dream. <span>Our Guidance.</span> Your Future.
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right: 6 Concise Visual Floating Cards */}
          <div className="why-pillars-grid">
            {visualPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <RevealOnScroll key={pillar.title} delay={pillar.delay} direction="up">
                  <div className="why-visual-card">
                    <div className="why-visual-card-top">
                      <div className="why-visual-icon">
                        <Icon size={24} />
                      </div>
                      <span className="why-visual-index">0{idx + 1}</span>
                    </div>
                    <h3 className="why-visual-title">{pillar.title}</h3>
                    <p className="why-visual-caption">{pillar.caption}</p>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>

        {/* Important Disclaimer */}
        <RevealOnScroll delay={200}>
          <div className="why-disclaimer-bar">
            <AlertCircle size={20} className="why-disclaimer-icon" />
            <p>
              <strong>Important Notice:</strong> Admission, scholarships and visa approvals are subject to the respective university and embassy requirements.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
