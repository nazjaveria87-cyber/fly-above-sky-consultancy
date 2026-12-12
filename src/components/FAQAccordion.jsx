import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQAccordion({ items = [], title, subtitle, showBadge = true }) {
  const [openIndex, setOpenIndex] = useState(0); // first item open by default

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section className="section" id="faqs">
      <div className="container">
        {(title || subtitle) && (
          <div className="section-header">
            {showBadge && (
              <div className="section-badge">
                <HelpCircle size={14} />
                <span>Got Questions?</span>
              </div>
            )}
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && <p className="section-subtitle">{subtitle}</p>}
          </div>
        )}

        <div className="faq-accordion-wrapper">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const q = item.question || item.q;
            const a = item.answer || item.a;

            return (
              <div 
                key={item.id || index} 
                className={`faq-item ${isOpen ? "active" : ""}`}
              >
                <button
                  type="button"
                  className="faq-question-btn"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                >
                  <span>{q}</span>
                  <div className="faq-toggle-icon">
                    <ChevronDown size={18} />
                  </div>
                </button>

                {isOpen && (
                  <div className="faq-answer-content">
                    <p>{a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
