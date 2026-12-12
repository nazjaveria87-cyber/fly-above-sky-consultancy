import { getWhatsAppUrl } from "../utils/whatsapp";

export const BUSINESS_INFO = {
  companyName: "Fly Above Sky Consultancy",
  phoneDisplay: "+92 315 0797918",
  phoneTelHref: "tel:+923150797918",
  whatsappNumber: "923150797918",
  whatsappBaseUrl: "https://wa.me/923150797918",
  email: "info@flyabovesky.com",
  emailHref: "mailto:info@flyabovesky.com",
  website: "www.flyaboveconsultancy.com",
  officeAddress: "Office #6, 1st Floor, Citi Tower, #9 Chungi, Multan, Pakistan.",
  officeShortLabel: "Citi Tower, #9 Chungi, Multan",
  // Confirmed business hours from existing Contact page
  officeHours: [
    { label: "Monday – Saturday", value: "9:00 AM – 6:00 PM (PKT)" },
    { label: "Sunday", value: "Closed" }
  ],
  // Address-based Google Maps search URL (replace with verified office pin URL when available)
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Office+6+Citi+Tower+9+Chungi+Multan+Pakistan",
  isVerifiedMapsPin: false
};

export const CONTACT_SERVICES = [
  "Study Visa",
  "Work Visa",
  "Visit Visa",
  "Internship Visa",
  "Translation",
  "Umrah Visa",
  "Documents Attestation",
  "Embassy Appointment"
];

// Services where a target country destination is not required
export const SERVICES_WITHOUT_DESTINATION = [
  "Translation",
  "Documents Attestation"
];

// Reused from existing confirmed website destination data (HomeDestinationsSection & Navbar)
export const CONTACT_DESTINATIONS = [
  "Italy",
  "China",
  "Dubai",
  "Qatar",
  "Not Sure Yet"
];

export const SOCIAL_PLATFORMS = [
  {
    id: "facebook",
    name: "Facebook",
    supportingText: "Discover our latest updates.",
    ctaLabel: "Follow Us",
    brandColor: "#1877F2",
    url: "https://www.facebook.com/flyaboveskyconsultancy",
    isVerified: true
  },
  {
    id: "instagram",
    name: "Instagram",
    supportingText: "Explore global opportunities.",
    ctaLabel: "Explore More",
    brandColor: "#E4405F",
    url: "https://www.instagram.com/flyabove_skyconsultancy/",
    isVerified: true
  },
  {
    id: "tiktok",
    name: "TikTok",
    supportingText: "Watch helpful visa and scholarship videos.",
    ctaLabel: "Watch Videos",
    brandColor: "#111827",
    url: "https://www.tiktok.com/@flyabove.consultancy",
    isVerified: true
  }
];

/**
 * Formats the Contact Page inquiry into the exact required WhatsApp message,
 * omitting any empty or undefined optional fields.
 */
export function buildContactPageWhatsAppMessage({
  fullName,
  phone,
  email,
  service,
  destination,
  message
}) {
  const lines = [
    "Hello Fly Above Sky Consultancy!",
    "I would like to inquire about your services.",
    `Full Name: ${fullName.trim()}`,
    `Phone / WhatsApp: ${phone.trim()}`
  ];

  if (email && email.trim()) {
    lines.push(`Email: ${email.trim()}`);
  }

  lines.push(`Selected Service: ${service.trim()}`);

  if (destination && destination.trim() && !SERVICES_WITHOUT_DESTINATION.includes(service)) {
    lines.push(`Preferred Destination: ${destination.trim()}`);
  }

  if (message && message.trim()) {
    lines.push(`My Inquiry: ${message.trim()}`);
  }

  lines.push("Please guide me regarding the relevant requirements and application process.");
  lines.push("Thank you!");

  return lines.join("\n");
}

export function getContactPageWhatsAppUrl(formValues) {
  return getWhatsAppUrl(buildContactPageWhatsAppMessage(formValues));
}

export function getDirectOfficeWhatsAppUrl() {
  return getWhatsAppUrl(
    "Hello Fly Above Sky Consultancy! I would like to inquire about visiting your Multan office or booking a consultation."
  );
}
