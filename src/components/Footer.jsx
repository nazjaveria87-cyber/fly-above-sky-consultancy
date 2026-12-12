import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  ChevronRight,
  Award,
  ExternalLink
} from "lucide-react";
import { WHATSAPP_DISPLAY_NUMBER, getWhatsAppUrl, buildGeneralInquiryMessage } from "../utils/whatsapp";
import logoImg from "../assets/logo.jpg";

const CURRENT_YEAR = new Date().getFullYear();
const OFFICE_MAP_URL =
  "https://www.bing.com/maps/default.aspx?v=2&where1=30.36949%2C%2076.47364";

export default function Footer() {
  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-grid footer-grid-3col">
          {/* Column 1: Brand Information */}
          <div className="footer-col">
            <Link to="/" style={{ display: "inline-flex", alignItems: "center", gap: "0.85rem", marginBottom: "1rem" }}>
              <img
                src={logoImg}
                alt="Fly Above Sky Consultancy"
                style={{ height: "64px", borderRadius: "8px", background: "#fff", padding: "2px" }}
              />
              <div>
                <div style={{ color: "#fff", fontWeight: 800, fontSize: "1.2rem", lineHeight: 1.1 }}>
                  FLY ABOVE <span style={{ color: "var(--color-gold-accent)" }}>SKY</span>
                </div>
                <div style={{ color: "var(--color-gold)", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.1em" }}>
                  EDUCATIONAL CONSULTANCY
                </div>
              </div>
            </Link>

            <p className="footer-about-text">
              Fly Above Sky Consultancy is a premier international educational consultancy specializing in student admissions, comprehensive document preparation, and study-abroad mentorship across Italy, China, Dubai, and Qatar.
            </p>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--color-gold-accent)", fontSize: "0.85rem", fontWeight: 600 }}>
              <Award size={16} />
              <span>Your Dream. Our Guidance. Your Future.</span>
            </div>

            {/* Social Media Links */}
            <div className="footer-social-row">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Follow Fly Above Sky Consultancy on Facebook"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Follow Fly Above Sky Consultancy on Instagram"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Follow Fly Above Sky Consultancy on TikTok"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .592.045.87.134V9.4a6.34 6.34 0 0 0-.87-.06A6.34 6.34 0 0 0 3 15.68a6.34 6.34 0 0 0 10.82 4.48c.36-.36.67-.77.92-1.22V10.2a8.27 8.27 0 0 0 4.85 1.55v-3.5a4.84 4.84 0 0 1-.0-.0v-.02z" />
                </svg>
              </a>

              {/* WhatsApp Quick Link */}
              <a
                href={getWhatsAppUrl(buildGeneralInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                style={{ backgroundColor: "#25D366", borderColor: "#25D366" }}
                aria-label="Chat on WhatsApp with Fly Above Sky Consultancy"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links-list">
              <li>
                <Link to="/" className="footer-link">
                  <ChevronRight size={14} />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="footer-link">
                  <ChevronRight size={14} />
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="footer-link">
                  <ChevronRight size={14} />
                  <span>Our Services</span>
                </Link>
              </li>
              <li>
                <Link to="/destinations" className="footer-link">
                  <ChevronRight size={14} />
                  <span>Our Destinations</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer-link">
                  <ChevronRight size={14} />
                  <span>Contact Us</span>
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="footer-link">
                  <ChevronRight size={14} />
                  <span>Privacy Policy</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className="footer-col">
            <h4 className="footer-col-title">Contact Us</h4>

            <div className="footer-contact-item">
              <MessageCircle size={18} className="footer-contact-icon" style={{ color: "#25D366" }} />
              <div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)" }}>
                  WhatsApp Counseling:
                </div>
                <a
                  href={getWhatsAppUrl(buildGeneralInquiryMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link"
                  style={{ fontWeight: 700 }}
                >
                  {WHATSAPP_DISPLAY_NUMBER}
                </a>
              </div>
            </div>

            <div className="footer-contact-item">
              <Mail size={18} className="footer-contact-icon" />
              <div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)" }}>
                  Email Inquiries:
                </div>
                <a href="mailto:info@flyabovesky.com" className="footer-contact-link">
                  info@flyabovesky.com
                </a>
              </div>
            </div>

            <div className="footer-contact-item">
              <MapPin size={18} className="footer-contact-icon" />
              <div>
                <div style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)" }}>
                  Office Address:
                </div>
                <a
                  href={OFFICE_MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-address-link"
                  title="View office location on Bing Maps"
                >
                  <span>Office No. 6, 1st Floor, Citi Tower, 9 Chungi, Multan, Pakistan, 60000.</span>
                  <ExternalLink size={13} className="footer-address-ext" />
                </a>
              </div>
            </div>

            <a
              href={getWhatsAppUrl(buildGeneralInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold btn-sm footer-cta-btn"
              style={{ width: "100%", marginTop: "0.75rem" }}
            >
              <Phone size={14} />
              <span>Contact Counselor</span>
            </a>
          </div>
        </div>

        {/* Footer Bottom / Copyright */}
        <div className="footer-bottom">
          <div>
            © {CURRENT_YEAR} <strong>Fly Above Sky Consultancy</strong>. All rights reserved. Professional Educational Mentorship.
          </div>

          <div className="footer-legal-links">
            <Link to="/privacy-policy" className="footer-legal-link">
              Privacy Policy
            </Link>
            <span style={{ color: "rgba(255, 255, 255, 0.3)" }}>|</span>
            <Link to="/contact" className="footer-legal-link">
              WhatsApp Support
            </Link>
            <span style={{ color: "rgba(255, 255, 255, 0.3)" }}>|</span>
            <span style={{ color: "rgba(255, 255, 255, 0.6)" }}>
              International Education Consultancy
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
