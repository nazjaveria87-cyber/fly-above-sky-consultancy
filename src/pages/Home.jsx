import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import SEOHead from "../components/SEOHead";
import HeroSlider from "../components/HeroSlider";
import HomeWelcomeSection from "../components/HomeWelcomeSection";
import WhyChooseSection from "../components/WhyChooseSection";
import HomeDestinationsSection from "../components/HomeDestinationsSection";
import ServiceCard from "../components/ServiceCard";
import StudentJourney from "../components/StudentJourney";
import ConsultancyProcess from "../components/ConsultancyProcess";
import FAQAccordion from "../components/FAQAccordion";
import RevealOnScroll from "../components/RevealOnScroll";
import { servicesData } from "../data/servicesData";
import { homepageFaqs } from "../data/faqsData";
import "../styles/home-redesign.css";

export default function Home() {
  return (
    <div className="home-page-root">
      <SEOHead
        title="Premier Study Abroad & Scholarship Mentorship"
        description="Fly Above Sky Consultancy guides aspiring students through international university admissions, student visa preparation, and scholarship mentorship across Italy, China, UAE, Qatar, Saudi Arabia, Turkey, and Europe."
        keywords="Fly Above Sky Consultancy, Study Abroad Consultancy, Study in Italy, Study in China, Study in UAE, Study in Qatar, Study in Saudi Arabia, Study in Turkey, Study in Europe, International Education Consultancy, Student Visa Assistance, University Admission Guidance"
      />

      {/* SECTION 1: HERO SLIDER */}
      <HeroSlider />

      {/* SECTION 2: WELCOME TO OUR CONSULTANCY (REDESIGNED) */}
      <HomeWelcomeSection />

      {/* SECTION 3: WHY CHOOSE FLY ABOVE SKY? */}
      <WhyChooseSection />

      {/* SECTION 4: OUR SERVICES */}
      <section className="section" id="services">
        <div className="container">
          <RevealOnScroll>
            <div className="section-header">
              <div className="section-badge">
                <BookOpen size={14} />
                <span>Comprehensive Services</span>
              </div>
              <h2 className="section-title">
                Our Specialized <span className="text-gold">Consultancy Services</span>
              </h2>
              <p className="section-subtitle">
                Explore our seven specialized student services designed to give you end-to-end guidance through university admissions, scholarships, and visa processing.
              </p>
            </div>
          </RevealOnScroll>

          <div className="services-grid">
            {servicesData.map((service, idx) => (
              <RevealOnScroll key={service.id} delay={(idx % 3) * 80}>
                <ServiceCard service={service} />
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delay={120}>
            <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
              <Link to="/services" className="btn btn-primary btn-lg">
                <span>View In-Depth Services Breakdown</span>
                <ArrowRight size={18} />
              </Link>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* SECTION 5: STUDY DESTINATIONS (7 DESTINATIONS) */}
      <HomeDestinationsSection />

      {/* SECTION 6: INTERNATIONAL STUDENT APPLICATION JOURNEY – 6 EASY STEPS */}
      <StudentJourney />

      {/* SECTION 7: OUR CONSULTANCY PROCESS */}
      <ConsultancyProcess />

      {/* SECTION 8: FREQUENTLY ASKED QUESTIONS */}
      <FAQAccordion
        items={homepageFaqs}
        title={<>Frequently Asked <span className="text-gold">Questions</span></>}
        subtitle="Find clear, verified answers to common inquiries regarding studying in Italy, China, regional scholarships, and visa procedures."
      />
    </div>
  );
}
