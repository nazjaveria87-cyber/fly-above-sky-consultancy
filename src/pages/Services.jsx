import React, { useRef, useState } from "react";
import SEOHead from "../components/SEOHead";
import ServicesHero from "../components/services/ServicesHero";
import ServicesBentoGrid from "../components/services/ServicesBentoGrid";
import ServiceDetailsModal from "../components/services/ServiceDetailsModal";
import AnimatedJourneyRoadmap from "../components/services/AnimatedJourneyRoadmap";
import AcademicProgrammes from "../components/services/AcademicProgrammes";
import ServicesCTA from "../components/services/ServicesCTA";
import {
  servicesPageServices,
  journeySteps,
  academicProgrammes
} from "../data/servicesPageData";
import "../styles/services-redesign.css";

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const lastTriggerRef = useRef(null);

  const handleSelectService = (service, triggerElement) => {
    lastTriggerRef.current = triggerElement || null;
    setSelectedService(service);
  };

  const handleCloseModal = () => {
    const returnFocusEl = lastTriggerRef.current;
    setSelectedService(null);
    if (returnFocusEl && typeof returnFocusEl.focus === "function") {
      window.requestAnimationFrame(() => {
        returnFocusEl.focus();
      });
    }
  };

  return (
    <div className="services-page-root">
      <SEOHead
        title="Our Services | Visa & Educational Consultancy"
        description="Explore Fly Above Sky Consultancy's study visa, work visa, visit visa, internship visa, translation, Umrah visa, document attestation, and embassy appointment guidance services."
        keywords="Study Visa, Work Visa, Visit Visa, Internship Visa, Translation, Umrah Visa, Documents Attestation, Embassy Appointment, Fly Above Sky Consultancy"
      />

      {/* Section 01: Cinematic 3D Hero */}
      <ServicesHero />

      {/* Section 02: Interactive 3D Services Bento Grid */}
      <ServicesBentoGrid
        services={servicesPageServices}
        onSelectService={handleSelectService}
      />

      {/* Section 03: Interactive Service Details Modal */}
      <ServiceDetailsModal
        service={selectedService}
        onClose={handleCloseModal}
      />

      {/* Section 04: Animated Airplane Journey Roadmap */}
      <AnimatedJourneyRoadmap steps={journeySteps} />

      {/* Section 05: Available Academic Programmes */}
      <AcademicProgrammes programmes={academicProgrammes} />

      {/* Section 06: Premium Final Consultation CTA */}
      <ServicesCTA />
    </div>
  );
}
