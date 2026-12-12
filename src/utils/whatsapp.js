export const WHATSAPP_NUMBER = "923150797918";
export const WHATSAPP_DISPLAY_NUMBER = "+92 315 0797918";

/**
 * Builds a direct wa.me link with URL-encoded message text
 * @param {string} text - Message content
 * @returns {string} Fully formatted WhatsApp URL
 */
export const getWhatsAppUrl = (text = "") => {
  if (!text) {
    return `https://wa.me/${WHATSAPP_NUMBER}`;
  }
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text.trim())}`;
};

/**
 * Formats inquiry message for the general contact form
 */
export const buildContactInquiryMessage = ({ name, phone, email, message, service = "", destination = "" }) => {
  let msg = `Hello Fly Above Sky Consultancy,\n\nI would like to inquire about your study-abroad services.\n\n`;
  msg += `Name: ${name || "Visitor"}\n`;
  msg += `Phone: ${phone || "N/A"}\n`;
  msg += `Email: ${email || "N/A"}\n`;
  
  if (destination) {
    msg += `Target Destination: ${destination}\n`;
  }
  if (service) {
    msg += `Service Requested: ${service}\n`;
  }
  
  msg += `\nMessage:\n${message || "I am seeking detailed information regarding university admissions and scholarship opportunities."}\n\n`;
  msg += `Please contact me with further information.`;
  return msg;
};

/**
 * Formats quick inquiry for a specific service
 */
export const buildServiceInquiryMessage = (serviceName) => {
  return `Hello Fly Above Sky Consultancy,\n\nI would like to inquire about your service: *${serviceName}*.\n\nPlease guide me on the requirements, process, and next steps.\n\nThank you!`;
};

/**
 * Formats personalized inquiry message for the redesigned Services Page modal
 */
export const buildServicesPageInquiryMessage = (serviceName) => {
  return `Hello Fly Above Sky Consultancy! I am interested in your ${serviceName} service. Please guide me regarding the requirements and application process.`;
};

/**
 * Formats quick inquiry for a specific destination
 */
export const buildDestinationInquiryMessage = (destinationName) => {
  const isScholarshipFocus = ["italy", "china"].includes((destinationName || "").toLowerCase());
  const focusText = isScholarshipFocus
    ? "and exploring fully funded scholarship opportunities and university admissions"
    : "and exploring international university admissions and study opportunities";

  return `Hello Fly Above Sky Consultancy,\n\nI am interested in studying in *${destinationName}* ${focusText}.\n\nPlease share the available programs, eligibility criteria, and consultation details.\n\nThank you!`;
};

/**
 * Formats general quick chat inquiry
 */
export const buildGeneralInquiryMessage = () => {
  return `Hello Fly Above Sky Consultancy,\n\nI am interested in exploring study-abroad opportunities (Italy / China) and scholarship guidance. Please assist me with a profile evaluation.\n\nThank you!`;
};
