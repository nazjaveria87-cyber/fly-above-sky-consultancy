import React from "react";
import { getWhatsAppUrl, buildGeneralInquiryMessage, WHATSAPP_DISPLAY_NUMBER } from "../utils/whatsapp";

export default function FloatingWhatsApp() {
  const whatsappUrl = getWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <div className="floating-whatsapp-container">
      <div className="floating-whatsapp-tooltip">
        Chat with our counselors ({WHATSAPP_DISPLAY_NUMBER})
      </div>
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className="floating-whatsapp-btn"
        aria-label="Direct WhatsApp Consultation with Fly Above Sky Consultancy"
      >
        <svg 
          width="32" 
          height="32" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>
    </div>
  );
}
