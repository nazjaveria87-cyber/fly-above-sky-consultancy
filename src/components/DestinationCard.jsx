import React from "react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  MessageCircle, 
  GraduationCap, 
  Award, 
  Calendar 
} from "lucide-react";
import { getWhatsAppUrl, buildDestinationInquiryMessage } from "../utils/whatsapp";

export default function DestinationCard({ destination }) {
  const { id, name, flag, campusImage, tagline, summary, scholarshipInfo, keyFacts } = destination;

  return (
    <div className="destination-card">
      <div className="dest-img-container">
        <img src={campusImage} alt={`${name} University Campus`} className="dest-img" loading="lazy" />
        <div className="dest-badge-flag">
          <span>{flag}</span>
          <span>Study in {name}</span>
        </div>
      </div>

      <div className="dest-content">
        <h3 className="dest-country-title">{name}</h3>
        <p className="dest-tagline">{tagline}</p>
        <p className="dest-summary">{summary}</p>

        <div className="dest-features-box">
          <div className="dest-features-item">
            <Award className="dest-check-icon" size={18} />
            <div>
              <strong>Scholarships: </strong>
              <span>{scholarshipInfo.subtitle}</span>
            </div>
          </div>
          <div className="dest-features-item">
            <GraduationCap className="dest-check-icon" size={18} />
            <div>
              <strong>Admission: </strong>
              <span>English-taught Bachelor's, Master's & PhD programs</span>
            </div>
          </div>
          <div className="dest-features-item">
            <Calendar className="dest-check-icon" size={18} />
            <div>
              <strong>Primary Intake: </strong>
              <span>{keyFacts?.find(k => k.label.includes("Intake"))?.value || "September / October"}</span>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginTop: "auto", flexWrap: "wrap" }}>
          <Link 
            to={`/destinations/${id}`} 
            className="btn btn-primary"
            style={{ flex: "1 1 auto" }}
          >
            <span>Explore {name}</span>
            <ArrowRight size={16} />
          </Link>

          <a 
            href={getWhatsAppUrl(buildDestinationInquiryMessage(name))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            aria-label={`Inquire about studying in ${name} on WhatsApp`}
          >
            <MessageCircle size={16} />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
