import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import SEOHead from "../components/SEOHead";
import { WHATSAPP_DISPLAY_NUMBER } from "../utils/whatsapp";

export default function PrivacyPolicy() {
  return (
    <>
      <SEOHead 
        title="Privacy Policy | Data Protection & Transparency"
        description="Learn how Fly Above Sky Consultancy handles student inquiries, WhatsApp communications, and respects visitor privacy through our frontend-only architecture."
        keywords="Privacy Policy Fly Above Sky Consultancy, Data Privacy, WhatsApp Communication Policy"
      />

      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb-nav">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Privacy Policy</span>
          </div>
          <h1 className="page-hero-title">Privacy Policy</h1>
          <p className="page-hero-subtitle">
            Our transparent data handling principles and privacy practices.
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="section">
        <div className="container-narrow">
          <div style={{ backgroundColor: "#fff", border: "1px solid var(--color-border)", borderRadius: "20px", padding: "3rem", boxShadow: "var(--shadow-sm)" }}>
            <div style={{ marginBottom: "2rem", borderBottom: "1px solid var(--color-border)", paddingBottom: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--color-gold)", fontWeight: 700, fontSize: "0.85rem", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                <ShieldCheck size={18} />
                <span>Effective Date: November 2026</span>
              </div>
              <h2 style={{ fontSize: "1.85rem", fontWeight: 800, color: "var(--color-primary-navy)", lineHeight: 1.3 }}>
                Commitment to Student Privacy & Transparency
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "2rem", color: "var(--color-text-main)", lineHeight: 1.75, fontSize: "0.975rem" }}>
              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-primary-navy)", marginBottom: "0.6rem" }}>
                  1. Overview & Frontend Architecture Disclosure
                </h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  Fly Above Sky Consultancy operates this website as an informational and inquiry platform. This website is built using a modern frontend-only architecture. We do <strong>not</strong> maintain a web server database, user registration portal, student login system, or automatic online application repository on this website.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-primary-navy)", marginBottom: "0.6rem" }}>
                  2. Information Submitted Through the Contact Form
                </h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  When you enter information into our web contact form (such as your Name, Phone Number, Email Address, and Inquiry Message), the form processes your inputs locally on your browser. Upon clicking "Send Inquiry on WhatsApp", the system formats this text into a standard URL-encoded link that opens directly within WhatsApp on your device.
                </p>
                <p style={{ color: "var(--color-text-muted)", marginTop: "0.5rem" }}>
                  We do not collect, harvest, store, or sell form inputs on our website hosting server.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-primary-navy)", marginBottom: "0.6rem" }}>
                  3. WhatsApp Communication & Counselor Discussions
                </h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  All direct consultation and document reviews take place through encrypted WhatsApp communications directly between you and our authorized educational counselors at <strong>{WHATSAPP_DISPLAY_NUMBER}</strong>. Academic documents, transcripts, and personal dossiers shared during private counseling are treated with absolute professional confidentiality and are utilized solely for evaluating university entrance and scholarship eligibility.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-primary-navy)", marginBottom: "0.6rem" }}>
                  4. Website Usage & Local Browsing
                </h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  Like most static websites, our hosting provider may log standard technical web traffic (such as IP addresses, browser types, and access timestamps) for security diagnostics and bandwidth performance. We do not deploy invasive marketing trackers or cross-site tracking scripts.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-primary-navy)", marginBottom: "0.6rem" }}>
                  5. Third-Party Services & External Links
                </h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  Our website contains links to external platforms, including WhatsApp (Meta Platforms, Inc.), social media networks (Facebook, Instagram, TikTok), and official Italian and Chinese government educational portals (such as Universitaly and CSC). We encourage visitors to review the privacy policies of those external services when navigating outside our domain.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-primary-navy)", marginBottom: "0.6rem" }}>
                  6. Data Protection Principles
                </h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  We adhere strictly to basic data minimization principles:
                </p>
                <ul style={{ paddingLeft: "1.25rem", listStyleType: "disc", color: "var(--color-text-muted)", marginTop: "0.5rem" }}>
                  <li>We ask only for academic details necessary to evaluate your study-abroad candidacy.</li>
                  <li>We do not share your contact number or email address with unauthorized third-party commercial marketing entities.</li>
                  <li>You may request deletion of your WhatsApp chat history and contact information at any time by messaging our counselor.</li>
                </ul>
              </div>

              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-primary-navy)", marginBottom: "0.6rem" }}>
                  7. Policy Updates
                </h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  Any revisions to this privacy statement will be published directly on this page with an updated effective date. We encourage visitors to periodically review this policy.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, color: "var(--color-primary-navy)", marginBottom: "0.6rem" }}>
                  8. Contact Information for Privacy Inquiries
                </h3>
                <p style={{ color: "var(--color-text-muted)" }}>
                  If you have questions or concerns regarding our privacy practices, you can contact us directly:
                </p>
                <div style={{ marginTop: "0.75rem", padding: "1.25rem", backgroundColor: "var(--color-bg-light)", borderRadius: "10px" }}>
                  <div><strong>Fly Above Sky Consultancy</strong></div>
                  <div>WhatsApp: {WHATSAPP_DISPLAY_NUMBER}</div>
                  <div>Email: info@flyabovesky.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
