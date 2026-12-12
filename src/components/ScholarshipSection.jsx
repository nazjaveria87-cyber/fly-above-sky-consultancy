import React from "react";
import { Link } from "react-router-dom";
import { 
  Award, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight, 
  MessageCircle,
  FileCheck,
  ShieldCheck,
  Building2
} from "lucide-react";
import { getWhatsAppUrl } from "../utils/whatsapp";

export default function ScholarshipSection() {
  return (
    <section className="section section-bg-navy" id="scholarships">
      <div className="container">
        <div className="section-header">
          <div className="section-badge section-badge-navy">
            <Award size={14} />
            <span>Fully Funded Opportunities</span>
          </div>
          <h2 className="section-title">
            Unlock <span className="text-gold">Fully Funded</span> Scholarship Guidance
          </h2>
          <p className="section-subtitle">
            Study abroad with substantial financial support. We provide meticulous mentorship for prestigious government and regional scholarship programs in Italy and China.
          </p>
        </div>

        {/* 2 Column Country Breakdown */}
        <div className="scholarship-highlight-grid">
          {/* Italy Box */}
          <div className="scholarship-box">
            <div className="scholarship-box-title">
              <span>🇮🇹 Italy Regional & DSU Grants</span>
            </div>
            <div className="scholarship-box-subtitle">
              Diritto allo Studio Universitario (DSU, ER.GO, LazioDisco, EDiSU)
            </div>

            <div className="scholarship-perks-list">
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>100% Tuition Fee Exemption:</strong> Zero university tuition costs for qualifying recipients</span>
              </div>
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>Free Accommodation:</strong> Subsidized or free room in university student dormitories</span>
              </div>
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>Daily Meal Credits:</strong> Free meals at university cafeterias & restaurants</span>
              </div>
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>Annual Cash Allowance:</strong> Approximately €5,000 to €7,500+ disbursed in installments</span>
              </div>
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>ISEE Parificato Mentorship:</strong> Complete guidance on family financial documentation</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "auto" }}>
              <Link to="/destinations/italy" className="btn btn-gold btn-sm">
                <span>Italy Scholarship Guide</span>
                <ArrowRight size={14} />
              </Link>
              <a 
                href={getWhatsAppUrl("Hello Fly Above Sky Consultancy, I would like to inquire about Italy DSU regional scholarship eligibility and ISEE Parificato.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-white btn-sm"
              >
                <MessageCircle size={14} />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* China Box */}
          <div className="scholarship-box">
            <div className="scholarship-box-title">
              <span>🇨🇳 China CSC Government Grants</span>
            </div>
            <div className="scholarship-box-subtitle">
              Chinese Government Scholarship (CSC), Silk Road & Provincial Funds
            </div>

            <div className="scholarship-perks-list">
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>Full Tuition Coverage:</strong> 100% tuition waiver for Bachelor's, Master's & PhD degrees</span>
              </div>
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>Free Campus Housing:</strong> Complimentary university dormitory (single or twin room)</span>
              </div>
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>Monthly Cash Stipend:</strong> RMB 2,500/mo (UG), RMB 3,000/mo (MS), RMB 3,500/mo (PhD)</span>
              </div>
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>Medical Insurance:</strong> Comprehensive health and accident insurance included</span>
              </div>
              <div className="scholarship-perk">
                <CheckCircle2 size={18} className="scholarship-perk-icon" />
                <span><strong>Research & Lab Access:</strong> Access to premier scientific laboratories and high computing</span>
              </div>
            </div>

            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "auto" }}>
              <Link to="/destinations/china" className="btn btn-gold btn-sm">
                <span>China CSC Guide</span>
                <ArrowRight size={14} />
              </Link>
              <a 
                href={getWhatsAppUrl("Hello Fly Above Sky Consultancy, I would like to inquire about China CSC Government Scholarship requirements and application deadlines.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-white btn-sm"
              >
                <MessageCircle size={14} />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* 3 Pillars of Our Scholarship Mentorship */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginTop: "3rem" }}>
          <div style={{ backgroundColor: "rgba(255, 255, 255, 0.06)", padding: "1.75rem", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
            <div style={{ color: "var(--color-gold-accent)", marginBottom: "0.75rem" }}>
              <ShieldCheck size={28} />
            </div>
            <h4 style={{ color: "#fff", fontSize: "1.1rem", marginBottom: "0.5rem" }}>1. Eligibility Evaluation</h4>
            <p style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem", lineHeight: 1.6 }}>
              We evaluate your academic performance, financial background, and research readiness to establish your qualification for regional and government grants.
            </p>
          </div>

          <div style={{ backgroundColor: "rgba(255, 255, 255, 0.06)", padding: "1.75rem", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
            <div style={{ color: "var(--color-gold-accent)", marginBottom: "0.75rem" }}>
              <Building2 size={28} />
            </div>
            <h4 style={{ color: "#fff", fontSize: "1.1rem", marginBottom: "0.5rem" }}>2. University Selection Assistance</h4>
            <p style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem", lineHeight: 1.6 }}>
              We map your academic profile to public institutions with high international quotas and generous regional scholarship partnerships.
            </p>
          </div>

          <div style={{ backgroundColor: "rgba(255, 255, 255, 0.06)", padding: "1.75rem", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
            <div style={{ color: "var(--color-gold-accent)", marginBottom: "0.75rem" }}>
              <FileCheck size={28} />
            </div>
            <h4 style={{ color: "#fff", fontSize: "1.1rem", marginBottom: "0.5rem" }}>3. Application Documentation Guidance</h4>
            <p style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "0.9rem", lineHeight: 1.6 }}>
              We assist in structuring academic portfolios, study plans, research proposals, family income declarations, and legal notarizations.
            </p>
          </div>
        </div>

        {/* Prominent CTA */}
        <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
          <Link to="/destinations" className="btn btn-gold btn-lg">
            <Award size={20} />
            <span>Explore Scholarship Opportunities</span>
          </Link>
        </div>

        {/* Required Non-Guarantee Disclaimer */}
        <div className="alert-disclaimer" style={{ backgroundColor: "rgba(255, 255, 255, 0.08)", borderColor: "var(--color-gold)", color: "rgba(255, 255, 255, 0.9)" }}>
          <AlertCircle size={22} className="alert-disclaimer-icon" style={{ color: "var(--color-gold-accent)" }} />
          <div>
            <strong style={{ color: "var(--color-gold-accent)" }}>Official Transparency Notice: </strong>
            Scholarship awards, university admissions, student visas, and financial stipends are granted solely at the discretion of the relevant universities, regional government authorities, and diplomatic consulates. Fly Above Sky Consultancy provides professional advisory, profile assessment, and document structuring services; we do not guarantee admissions, scholarship allocations, or visa approvals.
          </div>
        </div>
      </div>
    </section>
  );
}
