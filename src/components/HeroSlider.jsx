import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  MessageCircle,
  Award,
  Sparkles,
  Globe2,
  GraduationCap,
  ShieldCheck
} from "lucide-react";
import { getWhatsAppUrl, buildGeneralInquiryMessage } from "../utils/whatsapp";
import CountryFlag from "./CountryFlag";

const SLIDE_DURATION_MS = 7800;

const slidesData = [
  {
    id: 1,
    layout: "left",
    tagline: "Premier International Education Consultancy",
    headline: "Your Journey to International Education Starts Here.",
    highlightWords: ["International", "Education"],
    description:
      "Discover global educational opportunities, explore scholarship guidance, and take the next step toward your academic future with Fly Above Sky Consultancy.",
    image: "/images/slider1.jpg",
    imageAlt: "International university campus and global study journey",
    primaryCta: { text: "Free Consultation", isWhatsApp: true },
    secondaryCta: { text: "Explore Destinations", link: "/destinations" }
  },
  {
    id: 2,
    layout: "right",
    tagline: "Study in Europe's Academic Heartland",
    headline: "Study in Italy with Regional & DSU Scholarships.",
    highlightWords: ["Italy", "DSU", "Scholarships"],
    description:
      "Benefit from tuition fee waivers, university living allowances, and world-class European degrees with our specialized Italian admissions mentorship.",
    image: "/images/slider2.jpg",
    imageAlt: "Historic European university architecture in Italy",
    primaryCta: { text: "Explore Italy Opportunities", link: "/destinations/italy" },
    secondaryCta: { text: "Inquire on WhatsApp", isWhatsApp: true }
  },
  {
    id: 3,
    layout: "center",
    tagline: "Double First-Class World Rankings",
    headline: "Study in China with CSC Government Scholarships.",
    highlightWords: ["China", "CSC", "Scholarships"],
    description:
      "Experience cutting-edge technology, internationally recognised universities, and comprehensive government scholarship mentorship with Fly Above Sky.",
    image: "/images/slider3.jpg",
    imageAlt: "Modern research university campus in China",
    primaryCta: { text: "Explore China Opportunities", link: "/destinations/china" },
    secondaryCta: { text: "Inquire on WhatsApp", isWhatsApp: true }
  },
  {
    id: 4,
    layout: "editorial",
    tagline: "Global Guidance • Italy • China • Dubai • Qatar",
    headline: "Complete Visa & University Admission Assistance.",
    highlightWords: ["Visa", "Admission"],
    description:
      "From profile assessment and document preparation to admission applications and pre-departure briefings, we stand with you at every milestone.",
    image: "/images/slider4.jpg",
    imageAlt: "Students preparing for international university admission and travel",
    primaryCta: { text: "View Our Services", link: "/services" },
    secondaryCta: { text: "Contact Counselor", isWhatsApp: true }
  }
];

function renderTypedHeadline(headline, highlightWords, typedCount) {
  const visibleText = headline.slice(0, typedCount);
  const tokens = visibleText.split(/(\s+)/);

  return tokens.map((token, idx) => {
    const clean = token.replace(/[^a-zA-Z]/g, "");
    if (clean && highlightWords.includes(clean)) {
      return (
        <span key={idx} className="text-gold">
          {token}
        </span>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [typedHeadingCount, setTypedHeadingCount] = useState(0);
  const [typedDescCount, setTypedDescCount] = useState(0);
  const [showCtas, setShowCtas] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia) {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  const touchStartXRef = useRef(null);
  const heroContainerRef = useRef(null);
  const activeSlide = slidesData[currentSlide];

  // Listen to reduced-motion preference changes
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Typewriter sequence synchronized with active slide
  useEffect(() => {
    if (prefersReducedMotion) return;

    const headlineLen = activeSlide.headline.length;
    const descWords = activeSlide.description.split(" ");

    let headingTimer = null;
    let descTimer = null;
    let ctaTimer = null;

    const resetTimer = setTimeout(() => {
      setTypedHeadingCount(0);
      setTypedDescCount(0);
      setShowCtas(false);
    }, 0);

    const startDelay = setTimeout(() => {
      let currentChar = 0;
      headingTimer = setInterval(() => {
        currentChar += 1;
        setTypedHeadingCount(currentChar);

        if (currentChar >= headlineLen) {
          clearInterval(headingTimer);
          let currentWord = 0;
          descTimer = setInterval(() => {
            currentWord += 1;
            setTypedDescCount(currentWord);

            if (currentWord >= descWords.length) {
              clearInterval(descTimer);
              ctaTimer = setTimeout(() => {
                setShowCtas(true);
              }, 140);
            }
          }, 42);
        }
      }, 30);
    }, 180);

    return () => {
      clearTimeout(resetTimer);
      clearTimeout(startDelay);
      if (headingTimer) clearInterval(headingTimer);
      if (descTimer) clearInterval(descTimer);
      if (ctaTimer) clearTimeout(ctaTimer);
    };
  }, [currentSlide, activeSlide.headline, activeSlide.description, prefersReducedMotion]);

  // Automatic slide advancement
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slidesData.length - 1 ? 0 : prev + 1));
    }, SLIDE_DURATION_MS);
    return () => clearInterval(interval);
  }, [isPaused, currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slidesData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slidesData.length - 1 : prev - 1));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const diff = touchStartXRef.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    touchStartXRef.current = null;
  };

  const handleHeroPointerMove = (e) => {
    if (prefersReducedMotion || e.pointerType !== "mouse" || !heroContainerRef.current) return;
    const rect = heroContainerRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * -18;
    const py = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * -12;
    heroContainerRef.current.style.setProperty("--hero-px", `${px.toFixed(1)}px`);
    heroContainerRef.current.style.setProperty("--hero-py", `${py.toFixed(1)}px`);
  };

  const handleHeroPointerLeave = () => {
    setIsPaused(false);
    if (heroContainerRef.current) {
      heroContainerRef.current.style.setProperty("--hero-px", "0px");
      heroContainerRef.current.style.setProperty("--hero-py", "0px");
    }
  };

  const descWords = useMemo(() => activeSlide.description.split(" "), [activeSlide.description]);
  const effectiveHeadingCount = prefersReducedMotion ? activeSlide.headline.length : typedHeadingCount;
  const effectiveDescCount = prefersReducedMotion ? descWords.length : typedDescCount;
  const effectiveShowCtas = prefersReducedMotion ? true : showCtas;
  const isHeadingDone = effectiveHeadingCount >= activeSlide.headline.length;
  const isDescDone = effectiveDescCount >= descWords.length;

  return (
    <section
      ref={heroContainerRef}
      className="hero-slider-container home-hero-enhanced"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleHeroPointerLeave}
      onPointerMove={handleHeroPointerMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Fly Above Sky Consultancy Highlights"
    >
      {slidesData.map((slide, index) => {
        const isActive = index === currentSlide;
        const slideDescWords = slide.description.split(" ");

        return (
          <div
            key={slide.id}
            className={`hero-slide hero-slide--${slide.layout} ${isActive ? "active" : ""}`}
            aria-hidden={!isActive}
          >
            {/* Background Image Layer (replaceable via public/images/slider1-4.jpg) */}
            <img
              src={slide.image}
              alt={slide.imageAlt}
              className="hero-slide-bg-img"
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              decoding="async"
            />

            {/* Tailored Directional Overlay + Ambient Architectural Glow */}
            <div className={`hero-slide-overlay hero-slide-overlay--${slide.layout}`} />
            <div className="hero-ambient-grid" aria-hidden="true" />

            <div className="container hero-content-wrapper">
              <div className={`hero-layout-shell hero-layout--${slide.layout}`}>
                <div className="hero-content">
                  <div className={`hero-tagline ${isActive ? "is-entered" : ""}`}>
                    <Award size={14} />
                    <span>{slide.tagline}</span>
                  </div>

                  {/* Typewriter Heading */}
                  <h1 className="hero-title" aria-label={slide.headline}>
                    {isActive ? (
                      <>
                        {renderTypedHeadline(slide.headline, slide.highlightWords, effectiveHeadingCount)}
                        {!prefersReducedMotion && (!isHeadingDone || !isDescDone) && (
                          <span className="hero-typing-cursor" aria-hidden="true">
                            |
                          </span>
                        )}
                      </>
                    ) : (
                      <span style={{ opacity: 0 }}>{slide.headline}</span>
                    )}
                  </h1>

                  {/* Progressive Supporting Description */}
                  <p className="hero-description" aria-label={slide.description}>
                    {isActive &&
                      slideDescWords.map((word, wIdx) => (
                        <span
                          key={wIdx}
                          className={`hero-desc-word ${wIdx < effectiveDescCount ? "visible" : ""}`}
                        >
                          {word}{" "}
                        </span>
                      ))}
                  </p>

                  {/* Delayed Staggered CTA Buttons */}
                  <div className={`hero-cta-group ${isActive && effectiveShowCtas ? "is-visible" : ""}`}>
                    {slide.primaryCta.isWhatsApp ? (
                      <a
                        href={getWhatsAppUrl(buildGeneralInquiryMessage())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-gold btn-lg"
                        tabIndex={isActive ? 0 : -1}
                      >
                        <MessageCircle size={18} />
                        <span>{slide.primaryCta.text}</span>
                      </a>
                    ) : (
                      <Link
                        to={slide.primaryCta.link}
                        className="btn btn-gold btn-lg"
                        tabIndex={isActive ? 0 : -1}
                      >
                        <span>{slide.primaryCta.text}</span>
                        <ArrowRight size={18} />
                      </Link>
                    )}

                    {slide.secondaryCta.isWhatsApp ? (
                      <a
                        href={getWhatsAppUrl(buildGeneralInquiryMessage())}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline-white btn-lg"
                        tabIndex={isActive ? 0 : -1}
                      >
                        <MessageCircle size={18} />
                        <span>{slide.secondaryCta.text}</span>
                      </a>
                    ) : (
                      <Link
                        to={slide.secondaryCta.link}
                        className="btn btn-outline-white btn-lg"
                        tabIndex={isActive ? 0 : -1}
                      >
                        <span>{slide.secondaryCta.text}</span>
                        <ArrowRight size={18} />
                      </Link>
                    )}
                  </div>
                </div>

                {/* Slide 4 Unique Balanced Editorial Feature Panel */}
                {slide.layout === "editorial" && (
                  <div className={`hero-editorial-card ${isActive && effectiveShowCtas ? "is-visible" : ""}`}>
                    <div className="hero-editorial-badge">
                      <Sparkles size={14} />
                      <span>Global Study Pathways</span>
                    </div>
                    <div className="hero-editorial-countries">
                      <Link to="/destinations/italy" className="hero-country-pill" tabIndex={isActive ? 0 : -1}>
                        <CountryFlag country="italy" size={18} />
                        <span>Italy</span>
                      </Link>
                      <Link to="/destinations/china" className="hero-country-pill" tabIndex={isActive ? 0 : -1}>
                        <CountryFlag country="china" size={18} />
                        <span>China</span>
                      </Link>
                      <Link to="/#dest-dubai" className="hero-country-pill" tabIndex={isActive ? 0 : -1}>
                        <CountryFlag country="dubai" size={18} />
                        <span>Dubai</span>
                      </Link>
                      <Link to="/#dest-qatar" className="hero-country-pill" tabIndex={isActive ? 0 : -1}>
                        <CountryFlag country="qatar" size={18} />
                        <span>Qatar</span>
                      </Link>
                    </div>
                    <div className="hero-editorial-pillars">
                      <div className="hero-editorial-pillar">
                        <Globe2 size={16} className="text-gold" />
                        <span>Personalized Destination Mapping</span>
                      </div>
                      <div className="hero-editorial-pillar">
                        <GraduationCap size={16} className="text-gold" />
                        <span>University & Document Guidance</span>
                      </div>
                      <div className="hero-editorial-pillar">
                        <ShieldCheck size={16} className="text-gold" />
                        <span>Structured Visa File Support</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Manual Control Arrows */}
      <button
        type="button"
        className="slider-control-btn slider-control-prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        type="button"
        className="slider-control-btn slider-control-next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <ChevronRight size={24} />
      </button>

      {/* Animated Pagination Indicators */}
      <div className="slider-indicators" role="tablist" aria-label="Hero slide navigation">
        {slidesData.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`slider-dot-pill ${isActive ? "active" : ""} ${isPaused ? "paused" : ""}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}: ${slide.tagline}`}
            >
              <span className="slider-dot-num">0{index + 1}</span>
              {isActive && (
                <span
                  key={`progress-${currentSlide}`}
                  className="slider-dot-progress"
                  style={{ animationDuration: `${SLIDE_DURATION_MS}ms` }}
                />
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
