import React from "react";
import { Link } from "react-router-dom";
import { 
  Globe2, 
  MessageCircle,
  ArrowRight,
  MapPin
} from "lucide-react";
import SEOHead from "../components/SEOHead";
import DestinationCard from "../components/DestinationCard";
import CountryFlag from "../components/CountryFlag";
import { destinationsData } from "../data/destinationsData";
import { CENTRAL_DESTINATIONS } from "../data/destinationsConfig";
import { getWhatsAppUrl, buildGeneralInquiryMessage, WHATSAPP_DISPLAY_NUMBER } from "../utils/whatsapp";

const additionalDestinations = CENTRAL_DESTINATIONS.filter(
  (d) => d.id !== "italy" && d.id !== "china"
);

export default function Destinations() {
  return (
    <>
      <SEOHead 
        title="Our Study Destinations | Italy, China, UAE, Qatar, Saudi Arabia, Turkey & Europe"
        description="Explore all seven international study destinations guided by Fly Above Sky Consultancy: Italy, China, UAE, Qatar, Saudi Arabia, Turkey, and Europe."
        keywords="Study Destinations, Study in Italy, Study in China, Study in UAE, Study in Qatar, Study in Saudi Arabia, Study in Turkey, Study in Europe"
      />

      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb-nav">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Our Destinations</span>
          </div>
          <h1 className="page-hero-title">Our Global Study Destinations</h1>
          <p className="page-hero-subtitle">
            Explore seven international higher education destinations offering recognized degrees, diverse cultural experiences, and guided admission and scholarship pathways.
          </p>
        </div>
      </section>

      {/* Main Destination Cards */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">
              <Globe2 size={14} />
              <span>Global Opportunities</span>
            </div>
            <h2 className="section-title">
              Seven Destinations: <span className="text-gold">World-Class Education</span>
            </h2>
            <p className="section-subtitle">
              Select any destination below to explore academic pathways, university options, and student visa guidance.
            </p>
          </div>

          <div className="destinations-grid" style={{ marginBottom: "3rem" }}>
            <DestinationCard destination={destinationsData.italy} />
            <DestinationCard destination={destinationsData.china} />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.75rem",
              marginBottom: "4rem"
            }}
          >
            {additionalDestinations.map((dest) => (
              <article key={dest.id} className="home-dest-card">
                <div className="home-dest-media" style={{ height: "210px" }}>
                  <img
                    src={dest.image}
                    alt={dest.imageAlt}
                    className="home-dest-img"
                    style={{ objectPosition: dest.objectPosition || "center center" }}
                    loading="lazy"
                  />
                  <div className="home-dest-overlay" />
                  <div className="home-dest-top-bar">
                    <span className="home-dest-flag-pill">
                      <CountryFlag country={dest.id} size={20} />
                      <span>{dest.name}</span>
                    </span>
                    <span className="home-dest-region-pill">
                      <MapPin size={11} />
                      <span>{dest.regionLabel}</span>
                    </span>
                  </div>
                  <div className="home-dest-media-title">
                    <h3 style={{ fontSize: "1.4rem" }}>{dest.heading}</h3>
                  </div>
                </div>
                <div className="home-dest-body" style={{ padding: "1.4rem" }}>
                  <p className="home-dest-desc" style={{ marginBottom: "1.2rem" }}>
                    {dest.homeDescription}
                  </p>
                  <Link to={dest.route} className="btn btn-primary" style={{ width: "100%" }}>
                    <span>{dest.ctaLabel}</span>
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Detailed Side-by-Side Comparison */}
          <div style={{ backgroundColor: "var(--color-bg-light)", borderRadius: "24px", padding: "3rem", border: "1px solid var(--color-border)" }}>
            <h3 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-primary-navy)", textAlign: "center", marginBottom: "0.5rem" }}>
              Quick Comparison: Italy vs China
            </h3>
            <p style={{ textAlign: "center", color: "var(--color-text-muted)", marginBottom: "2.5rem" }}>
              Compare key aspects to understand which destination best matches your academic and financial preferences.
            </p>

            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "600px" }}>
                <thead>
                  <tr style={{ backgroundColor: "var(--color-primary-navy)", color: "#fff" }}>
                    <th style={{ padding: "1rem", textAlign: "left", borderRadius: "8px 0 0 0" }}>Feature</th>
                    <th style={{ padding: "1rem", textAlign: "left" }}>🇮🇹 Study in Italy</th>
                    <th style={{ padding: "1rem", textAlign: "left", borderRadius: "0 8px 0 0" }}>🇨🇳 Study in China</th>
                  </tr>
                </thead>
                <tbody style={{ backgroundColor: "#fff" }}>
                  <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "1rem", fontWeight: 700, color: "var(--color-primary-navy)" }}>Key Scholarships</td>
                    <td style={{ padding: "1rem" }}>Regional Grants (DSU, ER.GO, LazioDisco, EDiSU)</td>
                    <td style={{ padding: "1rem" }}>Chinese Government Scholarship (CSC), Provincial, Presidential</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "1rem", fontWeight: 700, color: "var(--color-primary-navy)" }}>Tuition Waiver</td>
                    <td style={{ padding: "1rem" }}>Up to 100% waiver via ISEE regional grant criteria</td>
                    <td style={{ padding: "1rem" }}>100% full waiver under CSC scholarships</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "1rem", fontWeight: 700, color: "var(--color-primary-navy)" }}>Living Allowance</td>
                    <td style={{ padding: "1rem" }}>€5,000 - €7,500+/year cash grant + cafeteria meals</td>
                    <td style={{ padding: "1rem" }}>RMB 2,500 - 3,500/month monthly stipend + free dorm</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "1rem", fontWeight: 700, color: "var(--color-primary-navy)" }}>Language of Study</td>
                    <td style={{ padding: "1rem" }}>English (500+ programs) & Italian</td>
                    <td style={{ padding: "1rem" }}>English (Extensive catalog) & Chinese</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "1rem", fontWeight: 700, color: "var(--color-primary-navy)" }}>Primary Intake</td>
                    <td style={{ padding: "1rem" }}>September / October (Fall)</td>
                    <td style={{ padding: "1rem" }}>September (Fall) & March (Spring)</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--color-border)" }}>
                    <td style={{ padding: "1rem", fontWeight: 700, color: "var(--color-primary-navy)" }}>Top Fields of Study</td>
                    <td style={{ padding: "1rem" }}>Engineering, Architecture, Data Science, Business, Medicine</td>
                    <td style={{ padding: "1rem" }}>AI, Robotics, Computer Science, Engineering, Medicine (MBBS)</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "1rem", fontWeight: 700, color: "var(--color-primary-navy)" }}>Travel Mobility</td>
                    <td style={{ padding: "1rem" }}>Schengen Visa: Visa-free travel to 29 European countries</td>
                    <td style={{ padding: "1rem" }}>Safe modern domestic high-speed rail & Asian hub connectivity</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="section section-bg-navy" style={{ textAlign: "center" }}>
        <div className="container-narrow">
          <h2 className="section-title">
            Unsure Which Country Suits Your Profile?
          </h2>
          <p className="section-subtitle" style={{ marginBottom: "2rem" }}>
            Our counselors will review your previous degree, CGPA, budget, and long-term goals to help you choose between Italy and China.
          </p>
          <a 
            href={getWhatsAppUrl(buildGeneralInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gold btn-lg"
          >
            <MessageCircle size={20} />
            <span>Consult Counselor on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
          </a>
        </div>
      </section>
    </>
  );
}
