/**
 * Centralized configuration for the About Us page.
 *
 * TO REPLACE TEMPORARY IMAGES:
 * Simply drop your new photos into `public/images/` with the same filenames
 * (`ceo.jpg`, `chairman.jpg`, `about-hero.jpg`, `about-campus.jpg`),
 * or update the paths in `ABOUT_IMAGES` below.
 */

export const ABOUT_IMAGES = {
  heroBackground: "/images/about-hero.jpg",
  visionMissionBackground: "/images/about-campus.jpg",
  ceoPortrait: "/images/ceo.jpeg",
  chairmanPortrait: "/images/chairman.jpeg",
};

export const ABOUT_HERO_CONTENT = {
  heading: "About Fly Above Sky Consultancy",
  description:
    "Empowering students with transparent, specialized guidance to secure world-ranked university admissions and prestigious government scholarships in Italy and China.",
};

export const LEADERSHIP_PROFILES = {
  ceo: {
    label: "MESSAGE FROM THE CEO",
    name: "Dr Rifat",
    designation: "Chief Executive Officer (CEO)",
    company: "Fly Above Sky Educational Consultancy",
    initials: "DR",
    image: ABOUT_IMAGES.ceoPortrait,
    imageAlt: "Dr Rifat - Chief Executive Officer (CEO) of Fly Above Sky Educational Consultancy",
    headline: "Your Dream. Our Guidance. Your Future.",
    paragraphs: [
      "At Fly Above Sky Educational Consultancy, we believe every student deserves the opportunity to achieve their international education goals.",
      "From selecting your destination to securing university admission, preparing your visa file, and getting ready for departure, our experienced guidance team supports you at every stage.",
      "We don't just guide you towards admission; we help you prepare for a brighter international future.",
    ],
    closingLine: "Fly Above Sky Consultancy – Your Gateway to Global Education.",
  },
  chairman: {
    label: "MESSAGE FROM THE CHAIRMAN",
    name: "Zain ul Abiden",
    designation: "Chairman",
    company: "Fly Above Sky Educational Consultancy",
    initials: "ZA",
    image: ABOUT_IMAGES.chairmanPortrait,
    imageAlt: "Zain ul Abiden - Chairman of Fly Above Sky Educational Consultancy",
    salutation: "Dear Students and Parents,",
    paragraphs: [
      "At Fly Above Sky Educational Consultancy, our vision is to make international education opportunities accessible to talented and ambitious students.",
      "We are committed to providing professional guidance, transparency, and support throughout every stage of your international education journey.",
      "From choosing the right destination and checking eligibility to university admission, scholarship guidance, visa preparation, and pre-departure assistance, our team is here to guide you every step of the way.",
      "Our mission is not just to help students secure admission abroad, but to help them build a successful academic and professional future.",
    ],
    highlightQuote: "Your Dreams Are Our Responsibility, Your Success Is Our Mission.",
    signOff: "Best Regards,",
  },
};

export const VISION_MISSION_CARDS = {
  vision: {
    heading: "OUR VISION",
    description:
      "To make international education opportunities accessible to talented and ambitious students, empowering them to achieve their academic dreams and build a successful global future.",
  },
  mission: {
    heading: "OUR MISSION",
    description:
      "To provide professional guidance, transparency, and dedicated support throughout every stage of the international education journey — from destination selection and university admission to scholarships, visa preparation, and pre-departure assistance.",
  },
};
