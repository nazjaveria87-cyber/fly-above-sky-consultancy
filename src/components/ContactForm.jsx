import React, { useState } from "react";
import { 
  MessageCircle, 
  CheckCircle2, 
  AlertCircle 
} from "lucide-react";
import { 
  WHATSAPP_DISPLAY_NUMBER, 
  getWhatsAppUrl, 
  buildContactInquiryMessage 
} from "../utils/whatsapp";

export default function ContactForm({ defaultDestination = "", defaultService = "" }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    destination: defaultDestination,
    service: defaultService,
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  // Email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) {
      errs.name = "Full name is required.";
    } else if (formData.name.trim().length < 2) {
      errs.name = "Name must be at least 2 characters.";
    }

    if (!formData.phone.trim()) {
      errs.phone = "Phone number is required.";
    } else if (formData.phone.trim().length < 7) {
      errs.phone = "Please enter a valid phone number.";
    }

    if (!formData.email.trim()) {
      errs.email = "Email address is required.";
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }

    if (!formData.message.trim()) {
      errs.message = "Message is required.";
    } else if (formData.message.trim().length < 10) {
      errs.message = "Please provide a brief message (min 10 characters).";
    }

    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    // Format WhatsApp message as specified
    const waMessage = buildContactInquiryMessage({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      destination: formData.destination,
      service: formData.service,
      message: formData.message.trim()
    });

    const waUrl = getWhatsAppUrl(waMessage);

    // Provide user feedback and trigger WhatsApp opening
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      window.open(waUrl, "_blank", "noopener,noreferrer");
    }, 400);
  };

  return (
    <div className="contact-form-card">
      <div style={{ marginBottom: "1.75rem" }}>
        <h3 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--color-primary-navy)", marginBottom: "0.5rem" }}>
          Send Inquiry on WhatsApp
        </h3>
        <p style={{ color: "var(--color-text-muted)", fontSize: "0.95rem" }}>
          Fill in your details below. Your message will be formatted instantly to connect directly with our counselors at <strong>{WHATSAPP_DISPLAY_NUMBER}</strong>.
        </p>
      </div>

      <div className="form-notice-box">
        <MessageCircle size={20} style={{ color: "var(--color-whatsapp)", flexShrink: 0 }} />
        <span>
          <strong>Direct WhatsApp Integration:</strong> No registration or database wait times. Inquiries open straight into your WhatsApp app.
        </span>
      </div>

      {submittedSuccess && (
        <div style={{ backgroundColor: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: "12px", padding: "1.25rem", marginBottom: "1.5rem", color: "#1E40AF" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700, marginBottom: "0.25rem" }}>
            <CheckCircle2 size={18} />
            <span>WhatsApp Window Opened!</span>
          </div>
          <p style={{ fontSize: "0.875rem", margin: 0 }}>
            If WhatsApp did not open automatically, please click below:
          </p>
          <a 
            href={getWhatsAppUrl(buildContactInquiryMessage(formData))}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
            style={{ marginTop: "0.75rem" }}
          >
            Open WhatsApp Chat Now
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="name" className="form-label">
            Full Name <span className="required-star">*</span>
          </label>
          <div style={{ position: "relative" }}>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g. Muhammad Ali"
              className={`form-input ${errors.name ? "error" : ""}`}
              value={formData.name}
              onChange={handleChange}
              disabled={isSubmitting}
            />
          </div>
          {errors.name && (
            <div className="form-error-msg">
              <AlertCircle size={14} />
              <span>{errors.name}</span>
            </div>
          )}
        </div>

        {/* Phone & Email Row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Phone Number / WhatsApp <span className="required-star">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="e.g. +92 300 1234567"
              className={`form-input ${errors.phone ? "error" : ""}`}
              value={formData.phone}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {errors.phone && (
              <div className="form-error-msg">
                <AlertCircle size={14} />
                <span>{errors.phone}</span>
              </div>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email Address <span className="required-star">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="e.g. student@example.com"
              className={`form-input ${errors.email ? "error" : ""}`}
              value={formData.email}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {errors.email && (
              <div className="form-error-msg">
                <AlertCircle size={14} />
                <span>{errors.email}</span>
              </div>
            )}
          </div>
        </div>

        {/* Preferred Destination (Helpful filter) */}
        <div className="form-group">
          <label htmlFor="destination" className="form-label">
            Preferred Study Destination
          </label>
          <select
            id="destination"
            name="destination"
            className="form-select"
            value={formData.destination}
            onChange={handleChange}
            disabled={isSubmitting}
          >
            <option value="">Select Destination (Optional)</option>
            <option value="Italy">🇮🇹 Italy (DSU & Regional Scholarships)</option>
            <option value="China">🇨🇳 China (CSC & Government Scholarships)</option>
            <option value="Both / Need Advice">Need Counselor Advice on Both</option>
          </select>
        </div>

        {/* Message */}
        <div className="form-group">
          <label htmlFor="message" className="form-label">
            Your Inquiry / Educational Background <span className="required-star">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Please mention your current qualification (e.g. BS Computer Science, FSc/A-Levels), target intake, and questions regarding admissions or scholarships..."
            className={`form-textarea ${errors.message ? "error" : ""}`}
            value={formData.message}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          {errors.message && (
            <div className="form-error-msg">
              <AlertCircle size={14} />
              <span>{errors.message}</span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="btn btn-whatsapp btn-lg"
          style={{ width: "100%", justifyContent: "center" }}
          disabled={isSubmitting}
        >
          <MessageCircle size={20} />
          <span>{isSubmitting ? "Generating WhatsApp Message..." : "Send Inquiry on WhatsApp"}</span>
        </button>
      </form>
    </div>
  );
}
