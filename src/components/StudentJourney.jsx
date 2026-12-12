import React, { useState, useEffect, useRef } from "react";
import {
  Globe2,
  Target,
  FileText,
  GraduationCap,
  Stamp,
  PlaneTakeoff,
  Milestone,
  Gift,
  CheckCircle2,
  ChevronDown
} from "lucide-react";
import RevealOnScroll from "./RevealOnScroll";

const journeySteps = [
  {
    step: "01",
    title: "CHOOSE YOUR DESTINATION",
    shortLabel: "Choose Your Destination",
    preview: "Select the ideal study country aligned with your goals & budget.",
    icon: Globe2,
    intro:
      "Choose your preferred study destination according to your academic background, budget, and future career goals.",
    highlights: [
      {
        label: "Italy:",
        text: "Affordable European Education, World-Class Universities & DSU Scholarships."
      },
      {
        label: "China:",
        text: "Advanced Technology, International Universities & CSC Scholarship Opportunities."
      }
    ]
  },
  {
    step: "02",
    title: "CHECK YOUR ELIGIBILITY",
    shortLabel: "Check Your Eligibility",
    preview: "Comprehensive academic profile & scholarship eligibility review.",
    icon: Target,
    intro:
      "Our team evaluates your academic profile to identify suitable admission opportunities.",
    listHeading: "We check:",
    items: [
      "Academic Certificates & Transcripts",
      "Marks / CGPA Requirements",
      "Study Gap",
      "English Language Proficiency",
      "University Admission Criteria",
      "Scholarship Eligibility"
    ]
  },
  {
    step: "03",
    title: "PREPARE YOUR DOCUMENTS",
    shortLabel: "Prepare Your Documents",
    preview: "Step-by-step guidance for attestations, SOP, CV & legal files.",
    icon: FileText,
    intro:
      "We guide you in preparing all essential documents for university admission and visa applications.",
    listHeading: "Required Documents:",
    items: [
      "Valid Passport",
      "Matric & Intermediate Certificates",
      "Bachelor's / Master's Degree (if applicable)",
      "Updated CV / Resume",
      "Statement of Purpose (SOP)",
      "Recommendation Letters (LORs)",
      "English Language Certificate",
      "Financial & Sponsorship Documents",
      "HEC / IBCC Attestation (where required)",
      "MOFA Attestation / Apostille",
      "CIMEA / DOV (where required)"
    ]
  },
  {
    step: "04",
    title: "UNIVERSITY APPLICATION",
    shortLabel: "University Application",
    preview: "Program selection, portal submissions & deadline monitoring.",
    icon: GraduationCap,
    intro: "Our team assists you throughout the university application process.",
    listHeading: "Our Services Include:",
    items: [
      "University & Program Selection",
      "Admission Deadline Checking",
      "Online Application Submission",
      "Document Uploading",
      "Scholarship Application Guidance",
      "Application Status Monitoring",
      "Admission Letter Assistance"
    ]
  },
  {
    step: "05",
    title: "ADMISSION & VISA GUIDANCE",
    shortLabel: "Admission & Visa Guidance",
    preview: "Complete student visa dossier & embassy interview guidance.",
    icon: Stamp,
    intro:
      "After receiving university admission, we guide you through the student visa preparation process.",
    listHeading: "Our Assistance Includes:",
    items: [
      "Admission Letter Review",
      "Tuition Fee Guidance",
      "Financial & Sponsorship Documents",
      "Visa File Preparation Guidance",
      "Embassy Appointment Assistance",
      "Medical & Insurance Requirements",
      "Visa Interview Preparation (where applicable)"
    ]
  },
  {
    step: "06",
    title: "PREPARE FOR YOUR JOURNEY",
    shortLabel: "Prepare for Your Journey",
    preview: "Pre-departure briefings, flights, accommodation & arrival tips.",
    icon: PlaneTakeoff,
    intro: "Your international education journey begins!",
    listHeading: "We provide pre-departure guidance, including:",
    items: [
      "Flight Booking Guidance",
      "Accommodation / Hostel Guidance",
      "University Enrollment Instructions",
      "Travel Preparation Checklist",
      "Airport & Arrival Guidance",
      "Local Transportation Information",
      "Student Residence Permit Guidance",
      "University Orientation Information"
    ]
  }
];

export default function StudentJourney() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const [inView, setInView] = useState(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pinnedIndex, setPinnedIndex] = useState(null);
  const [canHover, setCanHover] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    }
    return true;
  });

  useEffect(() => {
    if (window.matchMedia) {
      const hoverMq = window.matchMedia("(hover: hover) and (pointer: fine)");
      const onChange = (e) => setCanHover(e.matches);
      hoverMq.addEventListener("change", onChange);
      return () => hoverMq.removeEventListener("change", onChange);
    }
  }, []);

  // Progressive step highlight when section enters viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Gently step through active stepper indicator once visible (stops when user interacts)
  useEffect(() => {
    if (!inView || pinnedIndex !== null || hoveredIndex !== null) return;
    const timer = setInterval(() => {
      setActiveStepIndex((prev) => (prev + 1) % journeySteps.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [inView, pinnedIndex, hoveredIndex]);

  const handleStepNavClick = (idx) => {
    setActiveStepIndex(idx);
    setPinnedIndex((prev) => (prev === idx ? null : idx));
    const cardEl = cardRefs.current[idx];
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const handleCardToggle = (idx) => {
    setActiveStepIndex(idx);
    setPinnedIndex((prev) => (prev === idx ? null : idx));
  };

  const highlightedStep = hoveredIndex ?? pinnedIndex ?? activeStepIndex;
  const progressPercent = ((highlightedStep) / (journeySteps.length - 1)) * 100;

  return (
    <section ref={sectionRef} className="section journey-section" id="journey">
      <div className="container">
        <RevealOnScroll>
          <div className="section-header">
            <div className="section-badge">
              <Milestone size={14} />
              <span>Step-by-Step Roadmap</span>
            </div>
            <h2 className="section-title">
              YOUR INTERNATIONAL STUDY JOURNEY – <span className="text-gold">6 EASY STEPS</span>
            </h2>
            <p className="section-subtitle">
              Follow our structured 6-step path from destination selection to departure.{" "}
              <span className="journey-hint-desktop">Hover or click any floating gift card below to unwrap its full checklist.</span>
              <span className="journey-hint-mobile">Tap any floating gift card below to unwrap its full checklist.</span>
            </p>
          </div>
        </RevealOnScroll>

        {/* Horizontal 6-Step Animated Stepper */}
        <div className={`journey-stepper-wrap ${inView ? "in-view" : ""}`}>
          <div className="journey-track-line" aria-hidden="true">
            <div
              className="journey-track-fill"
              style={{ width: inView ? `${progressPercent}%` : "0%" }}
            />
          </div>

          <div className="journey-stepper-grid">
            {journeySteps.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = idx <= highlightedStep;
              const isCurrent = idx === highlightedStep;

              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => handleStepNavClick(idx)}
                  className={`journey-stepper-node ${isHighlighted ? "is-passed" : ""} ${
                    isCurrent ? "is-current" : ""
                  }`}
                  style={{ transitionDelay: `${idx * 70}ms` }}
                  aria-label={`Step ${item.step}: ${item.title}`}
                >
                  <span className="journey-node-circle">
                    <Icon size={24} />
                  </span>
                  <span className="journey-node-step">STEP {item.step}</span>
                  <span className="journey-node-title">{item.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 6 Interactive Floating Gift-Box Cards */}
        <div className="gift-cards-grid">
          {journeySteps.map((item, idx) => {
            const Icon = item.icon;
            const isOpen = hoveredIndex === idx || pinnedIndex === idx;

            return (
              <div
                key={item.step}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={`gift-card-float-slot float-delay-${idx}`}
              >
                <article
                  className={`gift-box-card ${isOpen ? "is-open" : ""}`}
                  onMouseEnter={() => {
                    if (canHover) {
                      setHoveredIndex(idx);
                      setActiveStepIndex(idx);
                    }
                  }}
                  onMouseLeave={() => {
                    if (canHover) {
                      setHoveredIndex((prev) => (prev === idx ? null : prev));
                    }
                  }}
                >
                  {/* Decorative Golden Gift Ribbon */}
                  <div className="gift-ribbon-top" aria-hidden="true">
                    <span className="gift-ribbon-band" />
                    <span className="gift-bow-seal">
                      <Gift size={15} />
                    </span>
                  </div>

                  {/* Interactive Card Lid / Header (Always Visible) */}
                  <button
                    type="button"
                    className="gift-box-trigger"
                    onClick={() => handleCardToggle(idx)}
                    aria-expanded={isOpen}
                  >
                    <div className="gift-lid-header">
                      <div className="gift-lid-badge-row">
                        <span className="gift-step-pill">STEP {item.step}</span>
                        <span className="gift-action-pill">
                          <span>{isOpen ? "Opened" : canHover ? "Hover to Unbox" : "Tap to Open"}</span>
                          <ChevronDown size={14} className="gift-chevron" />
                        </span>
                      </div>

                      <div className="gift-lid-main">
                        <div className="gift-icon-orb">
                          <Icon size={24} />
                        </div>
                        <div className="gift-title-group">
                          <h3 className="gift-step-title">
                            STEP {item.step} – {item.title}
                          </h3>
                          <p className="gift-preview-text">{item.preview}</p>
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Unfolding Inner Gift Compartment */}
                  <div className="gift-box-body-collapse" aria-hidden={!isOpen}>
                    <div className="gift-box-body-inner">
                      <div className="gift-box-divider" />
                      <p className="gift-intro-text">{item.intro}</p>

                      {item.highlights && (
                        <div className="gift-highlights-list">
                          {item.highlights.map((hl) => (
                            <div key={hl.label} className="gift-highlight-item">
                              <CheckCircle2 size={16} className="gift-check-icon" />
                              <div>
                                <strong>{hl.label}</strong> <span>{hl.text}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {item.listHeading && (
                        <div className="gift-checklist-wrap">
                          <div className="gift-checklist-heading">{item.listHeading}</div>
                          <ul className="gift-checklist">
                            {item.items.map((bullet) => (
                              <li key={bullet} className="gift-checklist-item">
                                <CheckCircle2 size={15} className="gift-check-icon" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
