import React, { useRef, useState } from "react";
import { MapPin, Phone, Clock, Navigation, MessageCircle } from "lucide-react";
import OfficeMapScene3D from "./OfficeMapScene3D";
import { BUSINESS_INFO, getDirectOfficeWhatsAppUrl } from "../../config/contactConfig";

const STAGE_LABELS = [
  "01 • City Reveal",
  "02 • Navigation Route",
  "03 • Location Pin",
  "04 • Office Arrival"
];

export default function OfficeLocationSection() {
  const sectionRef = useRef(null);
  const [activeStage, setActiveStage] = useState(1);

  return (
    <section
      ref={sectionRef}
      className="contact-office-section"
      aria-labelledby="office-location-heading"
    >
      <div className="contact-office-ambient" aria-hidden="true" />

      <div className="container contact-office-container">
        {/* Left Column: Scroll-Controlled 3D Isometric City Map */}
        <div className="contact-office-visual-col">
          <div className="office-stage-tracker" aria-hidden="true">
            {STAGE_LABELS.map((label, idx) => (
              <span
                key={label}
                className={`office-stage-pill ${activeStage >= idx + 1 ? "is-lit" : ""}`}
              >
                {label}
              </span>
            ))}
          </div>

          <OfficeMapScene3D
            sectionTriggerRef={sectionRef}
            onStageChange={setActiveStage}
          />
        </div>

        {/* Right Column: Official Multan Office Details & Action Buttons */}
        <div className={`contact-office-info-col ${activeStage >= 4 ? "is-highlighted" : ""}`}>
          <div className="contact-eyebrow-pill contact-eyebrow-dark">
            <MapPin size={14} aria-hidden="true" />
            <span>VISIT OUR OFFICE</span>
          </div>

          <h2 id="office-location-heading" className="contact-office-heading">
            Your Global Journey <br />
            <span className="text-gold-accent">Begins in Multan.</span>
          </h2>

          <p className="contact-office-desc">
            Connect with our team in person and take the next step towards your international goals.
          </p>

          <div className="contact-office-details-card">
            {/* Address */}
            <div className="office-detail-row">
              <div className="office-detail-icon" aria-hidden="true">
                <MapPin size={19} />
              </div>
              <div>
                <h3 className="office-detail-title">{BUSINESS_INFO.companyName}</h3>
                <p className="office-detail-text">{BUSINESS_INFO.officeAddress}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="office-detail-row">
              <div className="office-detail-icon" aria-hidden="true">
                <Phone size={19} />
              </div>
              <div>
                <h3 className="office-detail-title">Contact Number</h3>
                <a href={BUSINESS_INFO.phoneTelHref} className="office-detail-link">
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="office-detail-row">
              <div className="office-detail-icon" aria-hidden="true">
                <Clock size={19} />
              </div>
              <div>
                <h3 className="office-detail-title">Office Hours</h3>
                <div className="office-hours-list">
                  {BUSINESS_INFO.officeHours.map((item) => (
                    <div key={item.label} className="office-hour-item">
                      <span>{item.label}:</span>{" "}
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="contact-office-actions">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold btn-lg"
            >
              <Navigation size={18} aria-hidden="true" />
              <span>Get Directions</span>
            </a>

            <a
              href={getDirectOfficeWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
