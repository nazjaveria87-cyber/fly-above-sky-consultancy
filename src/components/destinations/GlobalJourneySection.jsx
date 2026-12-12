import React, { useRef, useState } from "react";
import { MessageCircle, ArrowRight, Compass } from "lucide-react";
import GlobeScene3D from "./GlobeScene3D";
import { buildDestinationPageWhatsAppUrl } from "../../data/destinationPagesData";
import { WHATSAPP_DISPLAY_NUMBER } from "../../utils/whatsapp";

const COMPACT_PROCESS_STEPS = [
  { num: "01", title: "Consultation", desc: "Discuss your academic goals." },
  { num: "02", title: "Profile Assessment", desc: "Explore suitable opportunities." },
  { num: "03", title: "Application Guidance", desc: "Prepare for your next step." }
];

export default function GlobalJourneySection({ destination }) {
  const sectionRef = useRef(null);
  const [activeStage, setActiveStage] = useState(1);

  const whatsappUrl = buildDestinationPageWhatsAppUrl(destination.name);

  return (
    <section
      ref={sectionRef}
      className="dest-journey-section"
      aria-labelledby="dest-journey-heading"
    >
      <div className="dest-journey-ambient" aria-hidden="true" />

      <div className="container dest-journey-grid">
        {/* Left Column: Compact Narrative, 3 Steps & Consultation CTA */}
        <div className="dest-journey-left">
          <div className="dest-section-eyebrow dest-eyebrow-dark">
            <Compass size={14} aria-hidden="true" />
            <span>YOUR GLOBAL JOURNEY</span>
          </div>

          <h2 id="dest-journey-heading" className="dest-journey-heading">
            Your Future Is Ready for{" "}
            <span className="text-gold-accent">Takeoff.</span>
          </h2>

          <p className="dest-journey-supporting">
            From Pakistan to {destination.name}.
          </p>

          <p className="dest-journey-desc">
            Take the first step towards your international education journey with professional admission, scholarship, and student visa guidance.
          </p>

          {/* Compact 3-Step Application Process */}
          <ol className="dest-journey-steps" aria-label="Application process">
            {COMPACT_PROCESS_STEPS.map((step, idx) => (
              <li
                key={step.num}
                className={`dest-journey-step-item ${
                  activeStage >= idx + 2 ? "is-lit" : ""
                }`}
              >
                <span className="dest-journey-step-num">{step.num}</span>
                <div>
                  <strong className="dest-journey-step-title">{step.title}</strong>
                  <span className="dest-journey-step-desc">{step.desc}</span>
                </div>
              </li>
            ))}
          </ol>

          {/* Single Primary Consultation CTA */}
          <div className={`dest-journey-cta-wrap ${activeStage >= 4 ? "is-highlighted" : ""}`}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="dest-journey-cta-btn"
            >
              <MessageCircle size={20} aria-hidden="true" />
              <span>Book Free Consultation</span>
              <ArrowRight size={17} className="dest-journey-cta-arrow" aria-hidden="true" />
            </a>

            <div className="dest-journey-phone-line">
              <span>Official WhatsApp:</span>{" "}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dest-journey-phone-num"
              >
                {WHATSAPP_DISPLAY_NUMBER}
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Three.js Dotted Globe, Route & Airplane */}
        <div className="dest-journey-right">
          <GlobeScene3D
            destination={destination}
            sectionTriggerRef={sectionRef}
            onStageChange={setActiveStage}
          />
        </div>
      </div>
    </section>
  );
}
