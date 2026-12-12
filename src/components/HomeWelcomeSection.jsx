import React from "react";
import { Link } from "react-router-dom";
import {
  Sparkles,
  GraduationCap,
  Award,
  FileCheck2,
  ArrowRight,
  MessageCircle,
  Globe2
} from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";
import { getWhatsAppUrl, buildGeneralInquiryMessage } from "../utils/whatsapp";

const WELCOME_PILLARS = [
  { icon: GraduationCap, label: "Admissions Support" },
  { icon: Award, label: "Scholarship Guidance" },
  { icon: FileCheck2, label: "Student Visa Assistance" }
];

export default function HomeWelcomeSection() {
  return (
    <section className="section home-welcome-section" id="welcome">
      <div className="home-welcome-bg-orb" aria-hidden="true" />

      <div className="container">
        <div className="home-welcome-grid">
          {/* Left Column: Concise, High-Trust Overview */}
          <RevealOnScroll direction="left">
            <div className="home-welcome-content">
              <div className="section-badge">
                <Sparkles size={14} aria-hidden="true" />
                <span>Welcome to Our Consultancy</span>
              </div>

              <h2 className="home-welcome-title">
                Guiding Your Academic Journey{" "}
                <span className="text-gold">Across Borders</span>
              </h2>

              <p className="home-welcome-lead">
                Fly Above Sky Consultancy helps ambitious students turn study-abroad plans into reality—providing clear guidance for university admissions, scholarships, and student visas across{" "}
                <strong>Italy, China, UAE, Qatar, Saudi Arabia, Turkey, and Europe</strong>.
              </p>

              <div className="home-welcome-pillars">
                {WELCOME_PILLARS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="home-welcome-pillar-pill">
                      <span className="home-welcome-pillar-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>

              <div className="home-welcome-actions">
                <Link to="/about" className="btn btn-primary">
                  <span>Learn More About Us</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a
                  href={getWhatsAppUrl(buildGeneralInquiryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  <span>Chat with Counselor</span>
                </a>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right Column: Layered 3D-Inspired Visual Composition */}
          <RevealOnScroll direction="right" delay={120}>
            <div className="home-welcome-visual-stage">
              {/* Decorative Floating 3D Accent Ring & Glow */}
              <div className="home-welcome-orbit-ring" aria-hidden="true" />
              <div className="home-welcome-glow-card" aria-hidden="true" />

              <div className="home-welcome-photo-frame">
                <img
                  src="/images/about-hero.jpg"
                  alt="International students celebrating graduation at sunset"
                  loading="lazy"
                  decoding="async"
                  className="home-welcome-photo"
                />
                <div className="home-welcome-photo-tint" aria-hidden="true" />
              </div>

              {/* Floating Glass Pill (Top Right) */}
              <div className="home-welcome-float-top" aria-hidden="true">
                <Globe2 size={16} className="text-gold" />
                <span>7 Global Study Destinations</span>
              </div>

              {/* Floating Navy & Gold Accent Card (Bottom Left) */}
              <div className="home-welcome-float-badge">
                <div className="home-welcome-badge-icon" aria-hidden="true">
                  <Award size={26} />
                </div>
                <div>
                  <div className="home-welcome-badge-title">Trusted Mentorship</div>
                  <div className="home-welcome-badge-sub">
                    Admissions • Scholarships • Visas
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
