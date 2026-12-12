import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarCheck, MessageCircle, ArrowRight, Sparkles } from "lucide-react";
import InteractiveGlobe3D from "./InteractiveGlobe3D";
import {
  getWhatsAppUrl,
  buildGeneralInquiryMessage,
  WHATSAPP_DISPLAY_NUMBER
} from "../../utils/whatsapp";

gsap.registerPlugin(ScrollTrigger);

export default function ServicesCTA() {
  const sectionRef = useRef(null);
  const globeWrapRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from(".cta-reveal", {
        y: 20,
        opacity: 0.25,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: section,
          start: "top 95%",
          once: true
        }
      });

      if (globeWrapRef.current) {
        gsap.fromTo(
          globeWrapRef.current,
          { y: 40, scale: 0.94 },
          {
            y: -25,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.9
            }
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="services-cta-section"
      aria-labelledby="services-cta-heading"
    >
      {/* Golden Orbital Lines & Partially Visible 3D Globe */}
      <div className="services-cta-visual-layer" aria-hidden="true">
        <div className="services-cta-glow" />

        <svg
          className="services-cta-orbit-svg"
          viewBox="0 0 1200 520"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M -60 440 C 240 240, 620 140, 1140 210"
            stroke="rgba(233, 174, 24, 0.35)"
            strokeWidth="2"
            strokeDasharray="8 10"
            className="cta-animated-route"
          />
          <path
            d="M 80 510 C 400 320, 740 230, 1240 280"
            stroke="rgba(233, 174, 24, 0.18)"
            strokeWidth="1.5"
          />
        </svg>

        <div ref={globeWrapRef} className="services-cta-globe-partial">
          <InteractiveGlobe3D interactive={false} initialYaw={0.8} rotationSpeed={0.002} />
        </div>

        <div className="services-cta-plane">
          <img
            src="/images/services/services-hero-airplane.svg"
            alt=""
            loading="lazy"
            width="150"
            height="100"
          />
        </div>
      </div>

      <div className="container services-cta-container">
        <div className="services-cta-content">
          <div className="services-eyebrow-pill services-eyebrow-dark cta-reveal">
            <Sparkles size={14} aria-hidden="true" />
            <span>START YOUR JOURNEY</span>
          </div>

          <h2 id="services-cta-heading" className="services-cta-heading cta-reveal">
            Ready to Take Your <span className="text-gold-accent">Next Big Step?</span>
          </h2>

          <p className="services-cta-supporting cta-reveal">
            Your Destination. Our Guidance.
          </p>

          <p className="services-cta-desc cta-reveal">
            Connect with Fly Above Sky Consultancy and receive professional guidance for your international journey.
          </p>

          <div className="services-cta-actions cta-reveal">
            <Link to="/contact" className="btn btn-gold btn-lg">
              <CalendarCheck size={19} aria-hidden="true" />
              <span>Book Free Consultation</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>

            <a
              href={getWhatsAppUrl(buildGeneralInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg"
            >
              <MessageCircle size={19} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="services-cta-phone cta-reveal">
            <span>Direct WhatsApp & Counseling Line:</span>
            <a
              href={getWhatsAppUrl(buildGeneralInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
            >
              {WHATSAPP_DISPLAY_NUMBER}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
