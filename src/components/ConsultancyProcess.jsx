import React from "react";
import { 
  MessagesSquare, 
  UserCheck, 
  Compass, 
  Award, 
  FileCheck2, 
  Plane,
  Workflow
} from "lucide-react";
import { getWhatsAppUrl, buildGeneralInquiryMessage } from "../utils/whatsapp";

const processSteps = [
  {
    num: "1",
    title: "Initial Consultation",
    desc: "Reach out via WhatsApp or our web form to discuss your academic interests, preferred intake, and budget.",
    icon: MessagesSquare
  },
  {
    num: "2",
    title: "Profile Assessment",
    desc: "Our counselors review your academic grades, graduation credits, and English qualifications to gauge competitiveness.",
    icon: UserCheck
  },
  {
    num: "3",
    title: "Destination Selection",
    desc: "We recommend programs and universities across Italy or China that best match your professional goals.",
    icon: Compass
  },
  {
    num: "4",
    title: "Admission & Scholarship Guidance",
    desc: "We assist with document drafting (SOP, CV) and guide you through university and scholarship portal submissions.",
    icon: Award
  },
  {
    num: "5",
    title: "Visa Documentation Guidance",
    desc: "We help compile an embassy-compliant visa dossier with verified financial proof and appointment planning.",
    icon: FileCheck2
  },
  {
    num: "6",
    title: "Pre-Departure Support",
    desc: "Receive packing advice, accommodation assistance, and arrival guidance for permits and local registrations.",
    icon: Plane
  }
];

export default function ConsultancyProcess() {
  return (
    <section className="section" id="process">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Workflow size={14} />
            <span>How We Work</span>
          </div>
          <h2 className="section-title">
            Our <span className="text-gold">Consultancy Process</span>
          </h2>
          <p className="section-subtitle">
            A clear, personalized consultation process designed to give students complete clarity and confidence at every turn.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "2rem" }}>
          {processSteps.map((step) => {
            const Icon = step.icon;
            return (
              <div 
                key={step.num}
                style={{
                  backgroundColor: "var(--color-white)",
                  borderRadius: "16px",
                  padding: "2rem",
                  border: "1px solid var(--color-border)",
                  boxShadow: "var(--shadow-sm)",
                  display: "flex",
                  gap: "1.25rem",
                  alignItems: "flex-start",
                  transition: "all var(--transition-normal)"
                }}
                className="process-card"
              >
                <div 
                  style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "12px",
                    backgroundColor: "var(--color-primary-navy)",
                    color: "var(--color-gold-accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    fontWeight: 800,
                    fontSize: "1.1rem"
                  }}
                >
                  <Icon size={24} />
                </div>

                <div>
                  <div style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--color-gold)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "0.25rem" }}>
                    Stage {step.num}
                  </div>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "var(--color-primary-navy)", marginBottom: "0.5rem" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "0.925rem", color: "var(--color-text-muted)", lineHeight: 1.6 }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <a 
            href={getWhatsAppUrl(buildGeneralInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-lg"
          >
            <span>Book Your Initial Consultation on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
