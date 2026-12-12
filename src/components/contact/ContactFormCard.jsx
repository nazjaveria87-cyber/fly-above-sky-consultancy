import React, { useState } from "react";
import {
  User,
  Phone,
  Mail,
  Briefcase,
  Globe2,
  MessageSquareText,
  AlertCircle,
  ExternalLink
} from "lucide-react";
import {
  CONTACT_SERVICES,
  SERVICES_WITHOUT_DESTINATION,
  CONTACT_DESTINATIONS,
  getContactPageWhatsAppUrl
} from "../../config/contactConfig";

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Accepts Pakistani (+92 3XX XXXXXXX, 03XX XXXXXXX) & international numbers (7-16 digits with spaces/hyphens/parentheses)
const PHONE_ALLOWED_CHARS_REGEX = /^\+?[\d\s\-()]+$/;

export default function ContactFormCard() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    destination: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [whatsappPromptUrl, setWhatsappPromptUrl] = useState("");

  const hideDestination = SERVICES_WITHOUT_DESTINATION.includes(formData.service);

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    } else if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = "Full name must be at least 2 characters.";
    }

    const rawPhone = formData.phone.trim();
    const digitsOnly = rawPhone.replace(/\D/g, "");
    if (!rawPhone) {
      nextErrors.phone = "Please enter your phone or WhatsApp number.";
    } else if (
      !PHONE_ALLOWED_CHARS_REGEX.test(rawPhone) ||
      digitsOnly.length < 10 ||
      digitsOnly.length > 15
    ) {
      nextErrors.phone = "Please enter a valid Pakistani or international phone number.";
    }

    if (formData.email.trim() && !EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!formData.service) {
      nextErrors.service = "Please select a service.";
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === "service" && SERVICES_WITHOUT_DESTINATION.includes(value)) {
        updated.destination = "";
      }
      return updated;
    });

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (whatsappPromptUrl) {
      setWhatsappPromptUrl("");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const url = getContactPageWhatsAppUrl(formData);
    setWhatsappPromptUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="contact-glass-form-card">
      <div className="contact-form-header">
        <h2 className="contact-form-heading">Let&apos;s Get in Touch</h2>
        <p className="contact-form-subtext">
          Tell us how we can help you. Our team is ready to guide you towards your next international opportunity.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="contact-form-fields">
        {/* 1. Full Name */}
        <div className="contact-field-group">
          <label htmlFor="contact-full-name" className="contact-field-label">
            Full Name <span className="contact-required">*</span>
          </label>
          <div className={`contact-input-wrap ${errors.fullName ? "has-error" : ""}`}>
            <User size={18} className="contact-input-icon" aria-hidden="true" />
            <input
              id="contact-full-name"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "err-full-name" : undefined}
              className="contact-input-control"
            />
          </div>
          {errors.fullName && (
            <p id="err-full-name" className="contact-field-error" role="alert">
              <AlertCircle size={14} aria-hidden="true" />
              <span>{errors.fullName}</span>
            </p>
          )}
        </div>

        {/* 2. Phone / WhatsApp & 3. Email */}
        <div className="contact-field-row">
          <div className="contact-field-group">
            <label htmlFor="contact-phone" className="contact-field-label">
              Phone / WhatsApp Number <span className="contact-required">*</span>
            </label>
            <div className={`contact-input-wrap ${errors.phone ? "has-error" : ""}`}>
              <Phone size={18} className="contact-input-icon" aria-hidden="true" />
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+92 3XX XXXXXXX"
                value={formData.phone}
                onChange={handleChange}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "err-phone" : undefined}
                className="contact-input-control"
              />
            </div>
            {errors.phone && (
              <p id="err-phone" className="contact-field-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{errors.phone}</span>
              </p>
            )}
          </div>

          <div className="contact-field-group">
            <label htmlFor="contact-email" className="contact-field-label">
              Email Address <span className="contact-optional">(Optional)</span>
            </label>
            <div className={`contact-input-wrap ${errors.email ? "has-error" : ""}`}>
              <Mail size={18} className="contact-input-icon" aria-hidden="true" />
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "err-email" : undefined}
                className="contact-input-control"
              />
            </div>
            {errors.email && (
              <p id="err-email" className="contact-field-error" role="alert">
                <AlertCircle size={14} aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        {/* 4. Select Service */}
        <div className="contact-field-group">
          <label htmlFor="contact-service" className="contact-field-label">
            Select Service <span className="contact-required">*</span>
          </label>
          <div className={`contact-input-wrap ${errors.service ? "has-error" : ""}`}>
            <Briefcase size={18} className="contact-input-icon" aria-hidden="true" />
            <select
              id="contact-service"
              name="service"
              required
              value={formData.service}
              onChange={handleChange}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "err-service" : undefined}
              className="contact-input-control contact-select-control"
            >
              <option value="">Choose a service</option>
              {CONTACT_SERVICES.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>
          {errors.service && (
            <p id="err-service" className="contact-field-error" role="alert">
              <AlertCircle size={14} aria-hidden="true" />
              <span>{errors.service}</span>
            </p>
          )}
        </div>

        {/* 5. Preferred Destination (conditionally hidden for Translation & Documents Attestation) */}
        {!hideDestination && (
          <div className="contact-field-group">
            <label htmlFor="contact-destination" className="contact-field-label">
              Preferred Destination <span className="contact-optional">(Optional)</span>
            </label>
            <div className="contact-input-wrap">
              <Globe2 size={18} className="contact-input-icon" aria-hidden="true" />
              <select
                id="contact-destination"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                className="contact-input-control contact-select-control"
              >
                <option value="">Select destination (optional)</option>
                {CONTACT_DESTINATIONS.map((dest) => (
                  <option key={dest} value={dest}>
                    {dest}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* 6. Your Message */}
        <div className="contact-field-group">
          <label htmlFor="contact-message" className="contact-field-label">
            Your Message <span className="contact-optional">(Optional)</span>
          </label>
          <div className="contact-input-wrap contact-textarea-wrap">
            <MessageSquareText
              size={18}
              className="contact-input-icon contact-textarea-icon"
              aria-hidden="true"
            />
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              placeholder="Tell us about your requirements or how we can help you..."
              value={formData.message}
              onChange={handleChange}
              className="contact-input-control contact-textarea-control"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button type="submit" className="contact-whatsapp-submit-btn">
          <WhatsAppIcon size={20} />
          <span>Send Inquiry on WhatsApp</span>
        </button>

        {whatsappPromptUrl && (
          <div className="contact-whatsapp-status" role="status">
            <div className="contact-whatsapp-status-title">
              <WhatsAppIcon size={17} />
              <span>Continue on WhatsApp to review and send your inquiry.</span>
            </div>
            <a
              href={whatsappPromptUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-whatsapp-fallback-link"
            >
              <span>Open WhatsApp if it did not launch automatically</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
