import { getWhatsAppUrl } from "../utils/whatsapp";

export const DESTINATION_ORIGIN_PAKISTAN = {
  name: "Pakistan",
  city: "Multan, Pakistan",
  lat: 30.16,
  lon: 71.52
};

export const BENEFITS_DISCLAIMER =
  "Scholarship benefits, funding amounts, eligibility, and visa conditions vary by programme, university, destination, and applicable regulations.";

export function buildDestinationPageWhatsAppUrl(destinationName) {
  const msg = `Hello Fly Above Sky Consultancy! I am interested in studying in ${destinationName}. Please guide me about available scholarship opportunities, admission requirements, and the application process.`;
  return getWhatsAppUrl(msg);
}

export const destinationPagesData = {
  italy: {
    id: "italy",
    name: "Italy",
    route: "/destinations/italy",
    displayHeading: "ITALY",
    supportingLine: "Your European Education Journey Starts Here.",
    heroBg: "/assets/destinations/italy/hero-bg.webp",
    heroFg: "/assets/destinations/italy/hero-fg.webp",
    heroAlt: "Roman Colosseum landmark in Italy under a dramatic sky",
    heroLayout: {
      bgPosition: "center 32%",
      fgMaxWidth: "min(92vw, 880px)",
      fgMaxHeight: "67%",
      fgMobileMaxHeight: "56%",
      fgObjectPosition: "center bottom"
    },
    isLongTitle: false,
    seoTitle: "Study in Italy | Fly Above Sky Consultancy",
    seoDescription:
      "Explore Study Abroad opportunities in Italy with Fly Above Sky Consultancy in Multan. Get Student Visa Guidance, University Admissions, and Scholarship Opportunities.",
    seoKeywords:
      "Study in Italy, Study Abroad, International Education, Scholarship Opportunities, Student Visa Guidance, University Admissions, Education Consultancy in Multan",
    coordinates: {
      lat: 41.9,
      lon: 12.5,
      cityLabel: "Rome, Italy",
      isRegionalHub: false
    },
    landmarkType: "colosseum",
    verificationMetadata: {
      verifiedDate: "2026-12-12",
      status: "Conditional wording applied; client-supplied specific euro ranges and immigration timelines require programme/statutory confirmation.",
      officialSources: [
        "https://www.universitaly.it/",
        "https://www.esteri.it/en/servizi-consolari-e-visti/ingressosoggiornoinitalia/visto_per_italia/"
      ]
    },
    benefits: [
      {
        number: "01",
        title: "Accommodation Support",
        description:
          "Eligible scholarship recipients may receive free or subsidized student accommodation, depending on the regional scholarship programme.",
        image: "/assets/destinations/benefits/bologna-street.webp",
        imageAlt: "Italian residential architecture and student neighborhood in Bologna",
        verificationStatus: "conditional"
      },
      {
        number: "02",
        title: "Tuition Fee Coverage",
        description:
          "Explore scholarship opportunities that may provide full or partial tuition fee coverage.",
        image: "/images/about-campus.jpg",
        imageAlt: "Historic university campus architecture",
        verificationStatus: "conditional"
      },
      {
        number: "03",
        title: "Scholarship Stipend",
        description:
          "Explore regional and institutional financial grants that may help support annual living expenses, depending on programme eligibility.",
        image: "/images/slider2.jpg",
        imageAlt: "Classic Italian landmark and educational setting in Rome",
        verificationStatus: "requires_programme_verification"
      },
      {
        number: "04",
        title: "Post-Study Opportunities",
        description:
          "Explore available post-graduation residence and career pathways.",
        image: "/assets/destinations/benefits/graduate-office.webp",
        imageAlt: "Young graduate working in a modern professional environment",
        verificationStatus: "requires_statutory_verification"
      },
      {
        number: "05",
        title: "Long-Term Residency Pathways",
        description:
          "Discover potential long-term residence pathways, subject to applicable immigration requirements.",
        image: "/assets/destinations/benefits/italy-town.webp",
        imageAlt: "Scenic Italian city streets and residential buildings",
        verificationStatus: "requires_statutory_verification"
      },
      {
        number: "06",
        title: "Part-Time Work",
        description:
          "Explore permitted part-time employment opportunities alongside your studies.",
        image: "/assets/destinations/benefits/cafe-laptop.webp",
        imageAlt: "International student working with a laptop at a European cafe",
        verificationStatus: "requires_statutory_verification"
      }
    ]
  },

  china: {
    id: "china",
    name: "China",
    route: "/destinations/china",
    displayHeading: "CHINA",
    supportingLine: "Discover Education Beyond Boundaries.",
    heroBg: "/assets/destinations/china/hero-bg.webp",
    heroFg: "/assets/destinations/china/hero-fg.webp",
    heroAlt: "Great Wall of China stretching across mountain ridges",
    heroLayout: {
      bgPosition: "center 35%",
      fgMaxWidth: "min(94vw, 980px)",
      fgMaxHeight: "64%",
      fgMobileMaxHeight: "54%",
      fgObjectPosition: "center bottom"
    },
    isLongTitle: false,
    seoTitle: "Study in China | Fly Above Sky Consultancy",
    seoDescription:
      "Discover Study Abroad pathways in China with Fly Above Sky Consultancy. Guidance on University Admissions, Fully Funded Scholarships, and Student Visa Guidance.",
    seoKeywords:
      "Study in China, Study Abroad, International Education, Fully Funded Scholarships, Student Visa Guidance, University Admissions, Education Consultancy in Multan",
    coordinates: {
      lat: 39.9,
      lon: 116.4,
      cityLabel: "Beijing, China",
      isRegionalHub: false
    },
    landmarkType: "pagoda",
    verificationMetadata: {
      verifiedDate: "2026-12-12",
      status: "General conditional wording; CSC and provincial awards depend on official annual announcements.",
      officialSources: ["https://www.campuschina.org/"]
    },
    benefits: [
      {
        number: "01",
        title: "Accommodation Support",
        description:
          "Explore accommodation benefits available through eligible scholarship programmes.",
        image: "/images/destinations/china.webp",
        imageAlt: "Modern Shanghai architectural skyline in China",
        verificationStatus: "conditional"
      },
      {
        number: "02",
        title: "Tuition Fee Coverage",
        description:
          "Discover scholarship programmes that may provide full or partial tuition coverage.",
        image: "/images/about-campus.jpg",
        imageAlt: "University academic building and campus grounds",
        verificationStatus: "conditional"
      },
      {
        number: "03",
        title: "Scholarship Stipend",
        description:
          "Explore financial support and living allowances offered by eligible Chinese scholarship programmes.",
        image: "/images/slider3.jpg",
        imageAlt: "Scenic cultural heritage landmark in China",
        verificationStatus: "conditional"
      },
      {
        number: "04",
        title: "Post-Graduation Opportunities",
        description:
          "Explore academic progression and career pathways after graduation, subject to applicable requirements.",
        image: "/assets/destinations/benefits/graduate-office.webp",
        imageAlt: "Graduate advancing in a modern professional workspace",
        verificationStatus: "conditional"
      }
    ]
  },

  uae: {
    id: "uae",
    name: "UAE",
    route: "/destinations/uae",
    displayHeading: "UAE",
    supportingLine: "Study in a Global Hub of Innovation.",
    heroBg: "/assets/destinations/uae/hero-bg.webp",
    heroFg: "/assets/destinations/uae/hero-fg.webp",
    heroAlt: "Burj Khalifa and Dubai skyline in the United Arab Emirates",
    heroLayout: {
      bgPosition: "center 40%",
      fgMaxWidth: "min(94vw, 980px)",
      fgMaxHeight: "76%",
      fgMobileMaxHeight: "60%",
      fgObjectPosition: "center bottom"
    },
    isLongTitle: false,
    seoTitle: "Study in UAE | Fly Above Sky Consultancy",
    seoDescription:
      "Explore Study Abroad opportunities in the UAE including Dubai with Fly Above Sky Consultancy. University Admissions, Scholarship Opportunities, and Student Visa Guidance.",
    seoKeywords:
      "Study in UAE, Study in Dubai, Study Abroad, International Education, Scholarship Opportunities, Student Visa Guidance, University Admissions, Education Consultancy in Multan",
    coordinates: {
      lat: 25.2,
      lon: 55.27,
      cityLabel: "Dubai, UAE",
      isRegionalHub: false
    },
    landmarkType: "burj-khalifa",
    verificationMetadata: {
      verifiedDate: "2026-12-12",
      status: "General conditional wording; university scholarships vary by institution.",
      officialSources: ["https://u.ae/en/information-and-services/education"]
    },
    benefits: [
      {
        number: "01",
        title: "Accommodation Support",
        description:
          "Explore accommodation assistance available through selected universities and scholarship programmes.",
        image: "/images/destinations/uae.webp",
        imageAlt: "Modern Dubai skyline in the United Arab Emirates",
        verificationStatus: "conditional"
      },
      {
        number: "02",
        title: "Tuition Scholarships",
        description:
          "Discover available tuition scholarships and educational funding opportunities.",
        image: "/images/about-campus.jpg",
        imageAlt: "International university campus building",
        verificationStatus: "conditional"
      },
      {
        number: "03",
        title: "Financial Support",
        description:
          "Explore eligible scholarship allowances and funding packages.",
        image: "/images/about-hero.jpg",
        imageAlt: "International university graduates celebrating together",
        verificationStatus: "conditional"
      },
      {
        number: "04",
        title: "Post-Graduation Opportunities",
        description:
          "Discover available career and residence pathways following graduation.",
        image: "/assets/destinations/benefits/graduate-office.webp",
        imageAlt: "Professional workspace for international graduates",
        verificationStatus: "conditional"
      }
    ]
  },

  qatar: {
    id: "qatar",
    name: "Qatar",
    route: "/destinations/qatar",
    displayHeading: "QATAR",
    supportingLine: "Where Global Education Meets Opportunity.",
    heroBg: "/assets/destinations/qatar/hero-bg.webp",
    heroFg: "/assets/destinations/qatar/hero-fg.webp",
    heroAlt: "Modern architectural skyline of Doha, Qatar",
    heroLayout: {
      bgPosition: "center 30%",
      fgMaxWidth: "min(90vw, 840px)",
      fgMaxHeight: "66%",
      fgMobileMaxHeight: "55%",
      fgObjectPosition: "center bottom"
    },
    isLongTitle: false,
    seoTitle: "Study in Qatar | Fly Above Sky Consultancy",
    seoDescription:
      "Discover International Education in Qatar with Fly Above Sky Consultancy. University Admissions, Scholarship Opportunities, and Student Visa Guidance from Multan.",
    seoKeywords:
      "Study in Qatar, Study Abroad, International Education, Scholarship Opportunities, Student Visa Guidance, University Admissions, Education Consultancy in Multan",
    coordinates: {
      lat: 25.29,
      lon: 51.53,
      cityLabel: "Doha, Qatar",
      isRegionalHub: false
    },
    landmarkType: "doha-tower",
    verificationMetadata: {
      verifiedDate: "2026-12-12",
      status: "General conditional wording; institutional awards vary by university.",
      officialSources: ["https://www.edu.gov.qa/"]
    },
    benefits: [
      {
        number: "01",
        title: "Accommodation Support",
        description:
          "Explore student housing benefits offered through eligible academic funding programmes.",
        image: "/images/destinations/qatar.webp",
        imageAlt: "Modern skyline of Doha, Qatar",
        verificationStatus: "conditional"
      },
      {
        number: "02",
        title: "Tuition Fee Coverage",
        description:
          "Discover available university scholarship opportunities.",
        image: "/images/about-campus.jpg",
        imageAlt: "Academic campus architecture",
        verificationStatus: "conditional"
      },
      {
        number: "03",
        title: "Scholarship Allowances",
        description:
          "Explore financial assistance and living allowances associated with selected scholarship programmes.",
        image: "/images/about-hero.jpg",
        imageAlt: "International students celebrating academic success",
        verificationStatus: "conditional"
      },
      {
        number: "04",
        title: "Post-Graduation Opportunities",
        description:
          "Discover potential academic progression and career pathways.",
        image: "/assets/destinations/benefits/graduate-office.webp",
        imageAlt: "Graduate working in a modern career environment",
        verificationStatus: "conditional"
      }
    ]
  },

  "saudi-arabia": {
    id: "saudi-arabia",
    name: "Saudi Arabia",
    route: "/destinations/saudi-arabia",
    displayHeading: "SAUDI ARABIA",
    supportingLine: "Explore New Horizons in Global Education.",
    heroBg: "/assets/destinations/saudi-arabia/hero-bg.webp",
    heroFg: "/assets/destinations/saudi-arabia/hero-fg.webp",
    heroAlt: "Kingdom Centre Tower in Riyadh, Saudi Arabia at sunset",
    heroLayout: {
      bgPosition: "center 42%",
      fgMaxWidth: "min(62vw, 420px)",
      fgMaxHeight: "75%",
      fgMobileMaxHeight: "60%",
      fgObjectPosition: "center bottom"
    },
    isLongTitle: true,
    seoTitle: "Study in Saudi Arabia | Fly Above Sky Consultancy",
    seoDescription:
      "Explore Study Abroad and Scholarship Opportunities in Saudi Arabia with Fly Above Sky Consultancy. University Admissions and Student Visa Guidance.",
    seoKeywords:
      "Study in Saudi Arabia, Study Abroad, International Education, Scholarship Opportunities, Student Visa Guidance, University Admissions, Education Consultancy in Multan",
    coordinates: {
      lat: 24.71,
      lon: 46.68,
      cityLabel: "Riyadh, Saudi Arabia",
      isRegionalHub: false
    },
    landmarkType: "kingdom-centre",
    verificationMetadata: {
      verifiedDate: "2026-12-12",
      status: "General proposed categories; specific stipends or immigration rules omitted pending programme verification.",
      officialSources: ["https://studyinsaudi.moe.gov.sa/"]
    },
    benefits: [
      {
        number: "01",
        title: "Scholarship Opportunities",
        description:
          "Explore available government and university scholarship programmes.",
        image: "/assets/destinations/benefits/riyadh-sunset.webp",
        imageAlt: "Kingdom Centre skyscraper in Riyadh, Saudi Arabia",
        verificationStatus: "general"
      },
      {
        number: "02",
        title: "Tuition Funding",
        description:
          "Discover potential tuition fee support through eligible scholarships.",
        image: "/images/destinations/saudi-arabia.webp",
        imageAlt: "Modern Saudi Arabian urban architecture in Riyadh",
        verificationStatus: "general"
      },
      {
        number: "03",
        title: "Student Accommodation",
        description:
          "Explore accommodation options and scholarship-related housing support.",
        image: "/images/about-campus.jpg",
        imageAlt: "University campus and student residential setting",
        verificationStatus: "general"
      },
      {
        number: "04",
        title: "Academic and Research Opportunities",
        description:
          "Discover international academic programmes and research pathways.",
        image: "/images/about-hero.jpg",
        imageAlt: "Graduating university students celebrating research milestones",
        verificationStatus: "general"
      },
      {
        number: "05",
        title: "Financial Assistance",
        description:
          "Explore available scholarship allowances and educational funding.",
        image: "/assets/destinations/benefits/graduate-office.webp",
        imageAlt: "Academic and professional planning workspace",
        verificationStatus: "general"
      }
    ]
  },

  turkey: {
    id: "turkey",
    name: "Turkey",
    route: "/destinations/turkey",
    displayHeading: "TURKEY",
    supportingLine: "Your Gateway to International Education.",
    heroBg: "/assets/destinations/turkey/hero-bg.webp",
    heroFg: "/assets/destinations/turkey/hero-fg.webp",
    heroAlt: "Istanbul skyline with Galata Tower and the Bosphorus in Turkey",
    heroLayout: {
      bgPosition: "center 36%",
      fgMaxWidth: "min(96vw, 1220px)",
      fgMaxHeight: "62%",
      fgMobileMaxHeight: "52%",
      fgObjectPosition: "center bottom"
    },
    isLongTitle: false,
    seoTitle: "Study in Turkey | Fly Above Sky Consultancy",
    seoDescription:
      "Study Abroad in Turkey with Fly Above Sky Consultancy. Get University Admissions support, Scholarship Opportunities guidance, and Student Visa Guidance.",
    seoKeywords:
      "Study in Turkey, Study Abroad, International Education, Scholarship Opportunities, Student Visa Guidance, University Admissions, Education Consultancy in Multan",
    coordinates: {
      lat: 41.01,
      lon: 28.98,
      cityLabel: "Istanbul, Turkey",
      isRegionalHub: false
    },
    landmarkType: "istanbul-dome",
    verificationMetadata: {
      verifiedDate: "2026-12-12",
      status: "General proposed categories; specific scholarship amounts depend on programme terms.",
      officialSources: ["https://www.turkiyeburslari.gov.tr/"]
    },
    benefits: [
      {
        number: "01",
        title: "Scholarship Opportunities",
        description:
          "Discover international scholarship and university funding opportunities.",
        image: "/assets/destinations/benefits/istanbul-galata.webp",
        imageAlt: "Istanbul skyline with Galata Tower and mosques across the Bosphorus",
        verificationStatus: "general"
      },
      {
        number: "02",
        title: "Tuition Fee Support",
        description:
          "Explore tuition coverage offered by eligible scholarship programmes.",
        image: "/images/about-campus.jpg",
        imageAlt: "University academic building",
        verificationStatus: "general"
      },
      {
        number: "03",
        title: "Accommodation Options",
        description:
          "Discover available student accommodation and housing assistance.",
        image: "/images/destinations/turkey.webp",
        imageAlt: "Historic waterfront architecture in Istanbul, Turkey",
        verificationStatus: "general"
      },
      {
        number: "04",
        title: "Financial Assistance",
        description:
          "Explore scholarship allowances and educational support opportunities.",
        image: "/images/about-hero.jpg",
        imageAlt: "International university graduates",
        verificationStatus: "general"
      },
      {
        number: "05",
        title: "International Education",
        description:
          "Experience diverse academic programmes and an internationally connected learning environment.",
        image: "/assets/destinations/benefits/cafe-laptop.webp",
        imageAlt: "Student studying in a vibrant international cafe setting",
        verificationStatus: "general"
      }
    ]
  },

  europe: {
    id: "europe",
    name: "Europe",
    route: "/destinations/europe",
    displayHeading: "EUROPE",
    supportingLine: "Multiple Destinations. Endless Academic Possibilities.",
    heroBg: "/assets/destinations/europe/hero-bg.webp",
    heroFg: "/assets/destinations/europe/hero-fg.webp",
    heroAlt: "Historic European university architecture and Gothic spires",
    heroLayout: {
      bgPosition: "center 35%",
      fgMaxWidth: "min(90vw, 840px)",
      fgMaxHeight: "64%",
      fgMobileMaxHeight: "54%",
      fgObjectPosition: "center bottom"
    },
    isLongTitle: false,
    seoTitle: "Study in Europe | Fly Above Sky Consultancy",
    seoDescription:
      "Explore International Education across Europe with Fly Above Sky Consultancy. University Admissions, Scholarship Opportunities, and Student Visa Guidance.",
    seoKeywords:
      "Study in Europe, Study Abroad, International Education, Scholarship Opportunities, Fully Funded Scholarships, Student Visa Guidance, University Admissions, Education Consultancy in Multan",
    coordinates: {
      lat: 50.85,
      lon: 4.35,
      cityLabel: "Brussels, Europe (Illustrative Regional Hub)",
      isRegionalHub: true
    },
    landmarkType: "europe-spire",
    verificationMetadata: {
      verifiedDate: "2026-12-12",
      status: "Regional overview; funding, work permissions, and residency timelines vary by individual European country.",
      officialSources: ["https://education.ec.europa.eu/study-in-europe"]
    },
    benefits: [
      {
        number: "01",
        title: "Accommodation Support",
        description:
          "Explore housing assistance available through selected European scholarship programmes.",
        image: "/assets/destinations/benefits/bologna-street.webp",
        imageAlt: "Historic European residential street",
        verificationStatus: "country_specific"
      },
      {
        number: "02",
        title: "Tuition Fee Coverage",
        description:
          "Discover eligible full or partial tuition funding opportunities.",
        image: "/assets/destinations/benefits/oxford-hall.webp",
        imageAlt: "Historic European university hall facade",
        verificationStatus: "country_specific"
      },
      {
        number: "03",
        title: "Scholarship Stipends",
        description:
          "Explore living allowances and financial support available through European funding programmes.",
        image: "/images/destinations/europe.webp",
        imageAlt: "Classic European university tower architecture",
        verificationStatus: "country_specific"
      },
      {
        number: "04",
        title: "Post-Study Opportunities",
        description:
          "Discover country-specific post-graduation residence and employment pathways.",
        image: "/assets/destinations/benefits/graduate-office.webp",
        imageAlt: "European graduate in a professional office",
        verificationStatus: "country_specific"
      },
      {
        number: "05",
        title: "Long-Term Residency Pathways",
        description:
          "Explore potential long-term residence options, subject to national immigration requirements.",
        image: "/assets/destinations/benefits/italy-town.webp",
        imageAlt: "Scenic European town and living environment",
        verificationStatus: "country_specific"
      },
      {
        number: "06",
        title: "Part-Time Work Opportunities",
        description:
          "Discover student employment opportunities permitted under the applicable country's regulations.",
        image: "/assets/destinations/benefits/cafe-laptop.webp",
        imageAlt: "Student working on a laptop at a European cafe",
        verificationStatus: "country_specific"
      }
    ]
  }
};
