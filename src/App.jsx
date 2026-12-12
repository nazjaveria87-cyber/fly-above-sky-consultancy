import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import CursorFollower from "./components/CursorFollower";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Destinations from "./pages/Destinations";
import Italy from "./pages/Italy";
import China from "./pages/China";
import DestinationDetail from "./pages/DestinationDetail";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import NotFound from "./pages/NotFound";

// Styles
import "./styles/global.css";
import "./styles/components.css";
import "./styles/responsive.css";
import "./styles/homepage-enhancements.css";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/destinations/italy" element={<Italy />} />
            <Route path="/destinations/china" element={<China />} />
            <Route path="/destinations/uae" element={<DestinationDetail destinationKey="uae" />} />
            <Route path="/destinations/dubai" element={<Navigate to="/destinations/uae" replace />} />
            <Route path="/destinations/qatar" element={<DestinationDetail destinationKey="qatar" />} />
            <Route path="/destinations/saudi-arabia" element={<DestinationDetail destinationKey="saudi-arabia" />} />
            <Route path="/destinations/turkey" element={<DestinationDetail destinationKey="turkey" />} />
            <Route path="/destinations/europe" element={<DestinationDetail destinationKey="europe" />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
        <CursorFollower />
      </div>
    </BrowserRouter>
  );
}
