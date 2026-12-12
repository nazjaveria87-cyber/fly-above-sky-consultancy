import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Phone, Mail, Sparkles } from "lucide-react";
import CommunicationScene3D from "./CommunicationScene3D";
import ContactFormCard from "./ContactFormCard";
import { BUSINESS_INFO } from "../../config/contactConfig";

const HEADING_TOP = ["Big", "Dreams."];
const HEADING_GOLD = ["One", "Conversation."];

export default function ContactFormSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".contact-hero-word", {
        y: 16,
        opacity: 0.85,
        duration: 0.48,
        stagger: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });

      gsap.from(".contact-left-reveal", {
        y: 14,
        opacity: 0.88,
        duration: 0.45,
        stagger: 0.06,
        delay: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity"
      });

      gsap.from(".contact-form-col", {
        x: 18,
        opacity: 0.88,
        duration: 0.52,
        delay: 0.06,
        ease: "power3.out",
        clearProps: "transform,opacity"
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="contact-form-section"
      aria-labelledby="contact-main-heading"
    >
      <div className="contact-section-bg-accent" aria-hidden="true" />

      <div className="container contact-form-grid">
        {/* Left Column: Intro, 3D Communication Scene, Direct Contact Links */}
        <div className="contact-intro-col">
          <div className="contact-eyebrow-pill contact-left-reveal">
            <Sparkles size={14} aria-hidden="true" />
            <span>LET&apos;S CONNECT</span>
          </div>

          <h1 id="contact-main-heading" className="contact-main-heading">
            <span className="contact-heading-line">
              {HEADING_TOP.map((word, idx) => (
                <span key={idx} className="contact-hero-word">
                  {word}
                </span>
              ))}
            </span>
            <span className="contact-heading-line">
              {HEADING_GOLD.map((word, idx) => (
                <span key={idx} className="contact-hero-word is-gold">
                  {word}
                </span>
              ))}
            </span>
          </h1>

          <p className="contact-intro-desc contact-left-reveal">
            Your global journey starts with a simple hello. Connect with our experts for professional visa, education, travel, and documentation guidance.
          </p>

          {/* Interactive 3D Communication Scene */}
          <div className="contact-3d-stage contact-left-reveal">
            <CommunicationScene3D />
          </div>

          {/* Clickable Phone & Email */}
          <div className="contact-direct-channels contact-left-reveal">
            <a
              href={BUSINESS_INFO.phoneTelHref}
              className="contact-channel-chip"
              aria-label={`Call Fly Above Sky Consultancy at ${BUSINESS_INFO.phoneDisplay}`}
            >
              <span className="contact-channel-icon">
                <Phone size={18} aria-hidden="true" />
              </span>
              <span className="contact-channel-text">
                <span className="contact-channel-label">Phone / WhatsApp</span>
                <span className="contact-channel-value">{BUSINESS_INFO.phoneDisplay}</span>
              </span>
            </a>

            <a
              href={BUSINESS_INFO.emailHref}
              className="contact-channel-chip"
              aria-label={`Email Fly Above Sky Consultancy at ${BUSINESS_INFO.email}`}
            >
              <span className="contact-channel-icon">
                <Mail size={18} aria-hidden="true" />
              </span>
              <span className="contact-channel-text">
                <span className="contact-channel-label">Email Address</span>
                <span className="contact-channel-value">{BUSINESS_INFO.email}</span>
              </span>
            </a>
          </div>
        </div>

        {/* Right Column: Glassmorphic WhatsApp Form */}
        <div className="contact-form-col">
          <ContactFormCard />
        </div>
      </div>
    </section>
  );
}
