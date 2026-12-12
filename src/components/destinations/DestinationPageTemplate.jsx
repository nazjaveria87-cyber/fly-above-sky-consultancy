import React, { Suspense, lazy, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "@fontsource/bebas-neue";
import "../../styles/destination-pages.css";
import SEOHead from "../SEOHead";
import { destinationPagesData } from "../../data/destinationPagesData";
import CinematicLandmarkHero from "./CinematicLandmarkHero";
import ExpandingBenefitsAccordion from "./ExpandingBenefitsAccordion";

gsap.registerPlugin(ScrollTrigger);

const GlobalJourneySection = lazy(() => import("./GlobalJourneySection"));

export default function DestinationPageTemplate({ destinationKey }) {
  const destination = destinationPagesData[destinationKey];

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => {
      window.cancelAnimationFrame(raf);
    };
  }, [destinationKey]);

  if (!destination) return null;

  return (
    <div className="dest-page-root" data-destination={destination.id}>
      <SEOHead
        title={destination.seoTitle}
        exactTitle
        description={destination.seoDescription}
        keywords={destination.seoKeywords}
      />

      {/* Section 01: Cinematic Layered Landmark Hero */}
      <CinematicLandmarkHero destination={destination} />

      {/* Section 02: Interactive Expanding Scholarship & Study Benefits */}
      <ExpandingBenefitsAccordion destination={destination} />

      {/* Section 03: Full 3D Global Journey & Consultation */}
      <Suspense
        fallback={
          <section
            className="dest-journey-section dest-journey-placeholder"
            aria-label={`Loading 3D global journey for ${destination.name}`}
          />
        }
      >
        <GlobalJourneySection destination={destination} />
      </Suspense>
    </div>
  );
}
