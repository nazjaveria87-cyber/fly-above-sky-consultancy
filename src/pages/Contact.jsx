import React, { Suspense, lazy } from "react";
import SEOHead from "../components/SEOHead";
import ContactFormSection from "../components/contact/ContactFormSection";
import "../styles/contact-redesign.css";

const OfficeLocationSection = lazy(() =>
  import("../components/contact/OfficeLocationSection")
);
const SocialMediaSection = lazy(() =>
  import("../components/contact/SocialMediaSection")
);

export default function Contact() {
  return (
    <div className="contact-page-root">
      <SEOHead
        title="Contact Us | Fly Above Sky Consultancy Multan"
        exactTitle
        description="Contact Fly Above Sky Consultancy in Multan for study visa, work visa, visit visa, internship visa, Umrah visa, translation, document attestation, and embassy appointment guidance."
        keywords="Contact Fly Above Sky Consultancy, Multan Visa Consultancy, Study Visa Pakistan, WhatsApp Consultation +92 315 0797918, Citi Tower Multan"
      />

      {/* Section 01: Premium Interactive 3D Contact Form */}
      <ContactFormSection />

      {/* Section 02: Animated 3D Office Location (Lazy-loaded) */}
      <Suspense fallback={<div className="contact-section-placeholder" aria-hidden="true" />}>
        <OfficeLocationSection />
      </Suspense>

      {/* Section 03: Interactive Social Media Connection (Lazy-loaded) */}
      <Suspense fallback={<div className="contact-section-placeholder-light" aria-hidden="true" />}>
        <SocialMediaSection />
      </Suspense>
    </div>
  );
}
