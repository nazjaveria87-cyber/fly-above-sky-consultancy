import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X, CheckCircle2, MessageCircle, CalendarCheck, ArrowRight } from "lucide-react";
import {
  getWhatsAppUrl,
  buildServicesPageInquiryMessage,
  WHATSAPP_DISPLAY_NUMBER
} from "../../utils/whatsapp";

export default function ServiceDetailsModal({ service, onClose }) {
  const [isVisible, setIsVisible] = useState(false);
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const closeTimerRef = useRef(null);

  const handleAnimatedClose = useCallback(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      onClose();
      return;
    }
    setIsVisible(false);
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      onClose();
    }, 220);
  }, [onClose]);

  useEffect(() => {
    if (!service) return undefined;

    const frameId = window.requestAnimationFrame(() => {
      setIsVisible(true);
    });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleAnimatedClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.cancelAnimationFrame(frameId);
      if (closeTimerRef.current) {
        window.clearTimeout(closeTimerRef.current);
      }
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [service, handleAnimatedClose]);

  if (!service) return null;

  const whatsappUrl = getWhatsAppUrl(buildServicesPageInquiryMessage(service.title));
  const isDarkVisual = service.theme === "navy";

  return (
    <div
      className={`service-modal-backdrop ${isVisible ? "is-open" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          handleAnimatedClose();
        }
      }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        className={`service-modal-panel ${isVisible ? "is-open" : ""}`}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleAnimatedClose}
          className="service-modal-close"
          aria-label={`Close ${service.title} details`}
        >
          <X size={20} />
        </button>

        <div className="service-modal-grid">
          {/* Left Visual Showcase */}
          <div className={`service-modal-visual-pane ${isDarkVisual ? "is-dark" : ""}`}>
            <div className="service-modal-badge-row">
              <span className="service-modal-num">{service.number}</span>
              <span className="service-modal-cat">{service.category}</span>
            </div>

            <div className="service-modal-img-wrap">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="service-modal-img"
              />
            </div>

            <div className="service-modal-direct-line">
              <span>Direct WhatsApp Guidance</span>
              <strong>{WHATSAPP_DISPLAY_NUMBER}</strong>
            </div>
          </div>

          {/* Right Content & Action Controls */}
          <div className="service-modal-content-pane">
            <h2 id="service-modal-title" className="service-modal-title">
              {service.title}
            </h2>

            <p className="service-modal-intro">{service.intro}</p>

            <div className="service-modal-coverage">
              <h3 className="service-modal-coverage-title">What This Service Covers</h3>
              <ul className="service-modal-list">
                {service.details.map((item, idx) => (
                  <li key={idx} className="service-modal-list-item">
                    <CheckCircle2 size={18} className="service-modal-check" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-modal-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp service-modal-btn"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>Inquire on WhatsApp</span>
              </a>

              <Link
                to="/contact"
                onClick={onClose}
                className="btn btn-primary service-modal-btn"
              >
                <CalendarCheck size={18} aria-hidden="true" />
                <span>Book Consultation</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
