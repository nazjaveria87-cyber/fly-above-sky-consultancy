import React from "react";
import { Link } from "react-router-dom";
import { Home, Compass, MessageCircle, AlertCircle } from "lucide-react";
import SEOHead from "../components/SEOHead";
import { getWhatsAppUrl, buildGeneralInquiryMessage } from "../utils/whatsapp";

export default function NotFound() {
  return (
    <>
      <SEOHead 
        title="Page Not Found (404)"
        description="The requested page could not be found. Navigate back to Fly Above Sky Consultancy's official study abroad pages."
      />

      <section className="section" style={{ minHeight: "65vh", display: "flex", alignItems: "center", textAlign: "center" }}>
        <div className="container-narrow">
          <div 
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              backgroundColor: "var(--color-gold-light)",
              color: "var(--color-gold)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 1.5rem auto"
            }}
          >
            <AlertCircle size={40} />
          </div>

          <h1 style={{ fontSize: "3.5rem", fontWeight: 900, color: "var(--color-primary-navy)", marginBottom: "0.5rem" }}>
            404
          </h1>

          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, color: "var(--color-primary-navy)", marginBottom: "1rem" }}>
            Page Not Found
          </h2>

          <p style={{ color: "var(--color-text-muted)", fontSize: "1.05rem", maxWidth: "540px", margin: "0 auto 2.5rem auto", lineHeight: 1.65 }}>
            The page you are looking for may have been moved, renamed, or is temporarily unavailable. Let us guide you back on track.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <Link to="/" className="btn btn-primary btn-lg">
              <Home size={18} />
              <span>Return to Homepage</span>
            </Link>

            <Link to="/destinations" className="btn btn-outline btn-lg">
              <Compass size={18} />
              <span>Explore Destinations</span>
            </Link>

            <a 
              href={getWhatsAppUrl(buildGeneralInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <MessageCircle size={18} />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
