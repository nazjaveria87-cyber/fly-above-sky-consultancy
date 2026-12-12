import React from "react";
import { Link } from "react-router-dom";
import { 
  Compass, 
  GraduationCap, 
  Award, 
  FileCheck, 
  Languages, 
  FileText, 
  PlaneTakeoff, 
  ArrowRight,
  MessageCircle
} from "lucide-react";
import { getWhatsAppUrl, buildServiceInquiryMessage } from "../utils/whatsapp";

const iconMap = {
  Compass,
  GraduationCap,
  Award,
  FileCheck,
  Languages,
  FileText,
  PlaneTakeoff
};

export default function ServiceCard({ service }) {
  const IconComponent = iconMap[service.icon] || Compass;

  return (
    <div className="service-card">
      {service.badge && (
        <span className="service-card-badge">{service.badge}</span>
      )}

      <div className="service-card-icon">
        <IconComponent size={30} />
      </div>

      <h3 className="service-card-title">{service.title}</h3>
      <p className="service-card-desc">{service.shortDesc}</p>

      <div className="service-card-footer">
        <Link to="/services" className="service-link">
          <span>Learn More</span>
          <ArrowRight size={15} />
        </Link>

        <a 
          href={getWhatsAppUrl(buildServiceInquiryMessage(service.title))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp btn-sm"
          style={{ padding: "0.45rem 0.85rem", fontSize: "0.8rem" }}
          aria-label={`Inquire about ${service.title} on WhatsApp`}
        >
          <MessageCircle size={14} />
          <span>Inquire</span>
        </a>
      </div>
    </div>
  );
}
