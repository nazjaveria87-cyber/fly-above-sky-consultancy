# Fly Above Sky Consultancy - Official Educational Consultancy Website

A complete, premium, modern, and fully responsive educational consultancy web application developed for **Fly Above Sky Consultancy** using React.js and Vite.

---

## 🌟 Executive Overview

Fly Above Sky Consultancy is a premier international education consultancy specializing in study-abroad opportunities, university admissions, fully funded scholarship guidance, and student visa assistance, focusing strategically on **Italy** and **China**.

This is a **frontend-only** website built strictly in accordance with client specifications:
- No backend database or user registration required.
- Direct contact and inquiries are routed through the official WhatsApp number: **+92 315 0797918**.
- Student Application Journey is an informational guide.
- Transparent disclaimer on university admissions and scholarship awards.

---

## 🎨 Brand Identity & Official Color Palette

Inspired by the official Fly Above Sky Consultancy emblem:
- **Primary Navy Blue**: `#0B1F4D`
- **Secondary Dark Blue**: `#152D59`
- **Primary Gold**: `#D99A16`
- **Accent Gold**: `#F4B51B`
- **Pure White**: `#FFFFFF`
- **Light Background**: `#F3F6FC`
- **Light Gray**: `#E8EDF5`
- **WhatsApp Green**: `#25D366`
- **Main Text**: `#17233B`

---

## 🚀 Technology Stack

- **React.js 19**
- **Vite 8**
- **React Router DOM 7** (Clean multi-page routing)
- **Lucide React** (Modern, scalable icon library)
- **HTML5 & Modern CSS3** (Modular CSS variables, responsive design, smooth animations)
- **Zero Backend / Zero Database Dependencies**

---

## 📄 Site Structure & Pages

1. **Home (`/`)**:
   - **Hero Slider**: 4 auto-rotating slides with manual controls, pause on hover, and direct CTA buttons.
   - **Welcome Section**: Introduction, focus areas, and official accreditation highlights.
   - **Why Choose Us**: 6 feature cards highlighting personalized counseling, scholarship focus, and visa assistance.
   - **Our Services**: Interactive grid displaying all 7 core consultancy services.
   - **Our Destinations**: Exclusive cards for Italy and China with key intake facts and scholarship highlights.
   - **Fully Funded Scholarship Opportunities**: Comprehensive breakdown of Italy DSU and China CSC grants, eligibility guidance, and official transparency disclaimers.
   - **Student Application Journey**: 6-step roadmap formatted as a horizontal timeline on desktop and vertical on mobile devices.
   - **Our Consultancy Process**: 6 structured stages of student mentorship.
   - **FAQ Accordion**: 8 interactive questions and verified answers.
   - **Final Call to Action**: Direct WhatsApp inquiry banner.

2. **About Us (`/about`)**:
   - Company introduction & Who We Are.
   - Our Mission, Vision, and Core Values (Integrity, Transparency, Student-Centric Guidance).
   - Our Commitment to Students and why students choose Fly Above Sky Consultancy.

3. **Our Services (`/services`)**:
   - In-depth, individual sections for all 7 services:
     1. Study Abroad Consultancy
     2. University Admission Guidance
     3. Fully Funded Scholarship Guidance
     4. Student Visa Assistance
     5. IELTS & Language Guidance
     6. Document Preparation
     7. Pre-Departure Guidance
   - Each service includes an icon, subtitle, description, key deliverables, and a direct WhatsApp inquiry button with pre-filled text.

4. **Our Destinations Overview (`/destinations`)**:
   - Comparative analysis of Italy vs China.
   - Side-by-side feature comparison table (tuition, scholarships, living costs, intakes, visa types, and travel mobility).
   - Direct links to dedicated country pages.

5. **Italy Destination Page (`/destinations/italy`)**:
   - Introduction to studying in Italy & top public universities (Politecnico di Milano, University of Bologna, Sapienza Rome, etc.).
   - Regional & DSU scholarships (tuition waiver + meals + €5,000 - €7,500+ living stipend).
   - ISEE Parificato economic evaluation guidance.
   - Required documentation (CIMEA comparability, Apostille, DoV, Transcripts).
   - Type D National Student Visa assistance and Universitaly portal pre-enrollment steps.
   - Dedicated Italy FAQs and WhatsApp CTA.

6. **China Destination Page (`/destinations/china`)**:
   - Introduction to studying in China & Double First-Class universities (Tsinghua, Peking, Zhejiang, SJTU, etc.).
   - Chinese Government Scholarships (CSC Type A & B, Silk Road, Provincial).
   - 100% tuition waiver + free dorm + monthly stipend (RMB 2,500 - 3,500/month).
   - Required documentation (Foreigner Physical Exam, Police Character Certificate notarized, Study Plan).
   - X1 Student Visa and JW201/JW202 authorization procedures.
   - Dedicated China FAQs and WhatsApp CTA.

7. **Contact Us (`/contact`)**:
   - WhatsApp contact: **+92 315 0797918**.
   - Email: `info@flyabovesky.com`.
   - Office hours and address placeholders.
   - Interactive validated contact form that compiles inquiries directly into formatted WhatsApp messages.
   - Social media placeholders (Facebook, Instagram, TikTok).

8. **Privacy Policy (`/privacy-policy`)**:
   - Clear disclosure of the frontend-only model.
   - Details on WhatsApp communication privacy, data minimization, and user rights.

9. **404 Page (`*`)**:
   - Clean, branded not-found page with quick navigation back to Home, Destinations, or WhatsApp.

---

## 📱 WhatsApp Integration Details

- **Official Number**: `+92 315 0797918`
- **International Digits**: `923150797918`
- **Floating Button**: Pulsing circular WhatsApp button fixed to the bottom right across all pages.
- **Contact Form**: Validates inputs (name, phone, email, message) and launches `https://wa.me/923150797918?text=...` with a formatted message structure.

---

## 🛠️ Local Development & Build Commands

Inside the project directory:

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 📁 Project Directory Structure

```
fly-above-sky-consultancy/
├── public/
│   ├── favicon.ico
│   ├── logo.jpg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   │   └── logo.jpg
│   ├── components/
│   │   ├── ConsultancyProcess.jsx
│   │   ├── ContactForm.jsx
│   │   ├── DestinationCard.jsx
│   │   ├── FAQAccordion.jsx
│   │   ├── FloatingWhatsApp.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSlider.jsx
│   │   ├── Navbar.jsx
│   │   ├── ScholarshipSection.jsx
│   │   ├── ScrollToTop.jsx
│   │   ├── SEOHead.jsx
│   │   ├── ServiceCard.jsx
│   │   └── StudentJourney.jsx
│   ├── data/
│   │   ├── destinationsData.js
│   │   ├── faqsData.js
│   │   └── servicesData.js
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── China.jsx
│   │   ├── Contact.jsx
│   │   ├── Destinations.jsx
│   │   ├── Home.jsx
│   │   ├── Italy.jsx
│   │   ├── NotFound.jsx
│   │   ├── PrivacyPolicy.jsx
│   │   └── Services.jsx
│   ├── styles/
│   │   ├── components.css
│   │   ├── global.css
│   │   └── responsive.css
│   ├── utils/
│   │   └── whatsapp.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

© 2026 Fly Above Sky Consultancy. All rights reserved.
