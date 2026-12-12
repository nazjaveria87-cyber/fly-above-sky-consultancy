import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Phone,
  Mail,
  Menu,
  X,
  ChevronDown,
  ArrowRight
} from "lucide-react";
import { WHATSAPP_DISPLAY_NUMBER, getWhatsAppUrl, buildGeneralInquiryMessage } from "../utils/whatsapp";
import logoImg from "../assets/logo.jpg";
import { CENTRAL_DESTINATIONS } from "../data/destinationsConfig";
import DestinationMegaMenu from "./navigation/DestinationMegaMenu";
import DestinationCoverflow from "./navigation/DestinationCoverflow";
import "../styles/destination-mega-menu.css";

function WhatsAppSvg({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDestOpen, setMobileDestOpen] = useState(true);
  const [destDropdownOpen, setDestDropdownOpen] = useState(false);
  const closeTimeoutRef = useRef(null);
  const dropdownWrapperRef = useRef(null);
  const destTriggerRef = useRef(null);
  const location = useLocation();
  const isDestinationsActive = location.pathname.startsWith("/destinations");

  // Handle scroll detection for sticky navbar style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus whenever route changes
  useEffect(() => {
    queueMicrotask(() => {
      setDestDropdownOpen(false);
      setMobileMenuOpen(false);
    });
  }, [location.pathname]);

  const closeMegaMenu = useCallback(({ restoreFocus = false } = {}) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDestDropdownOpen(false);
    if (restoreFocus && destTriggerRef.current) {
      window.requestAnimationFrame(() => {
        destTriggerRef.current?.focus();
      });
    }
  }, []);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    const handleOutsideClick = (e) => {
      if (dropdownWrapperRef.current && !dropdownWrapperRef.current.contains(e.target)) {
        closeMegaMenu({ restoreFocus: false });
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, [closeMegaMenu]);

  const openDropdown = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setDestDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setDestDropdownOpen(false);
    }, 180);
  };

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setDestDropdownOpen(false);
  };

  return (
    <>
      {/* Top Notification & Contact Bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <a
              href={getWhatsAppUrl(buildGeneralInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="top-bar-item"
            >
              <Phone size={14} className="top-bar-icon" />
              <span>WhatsApp: {WHATSAPP_DISPLAY_NUMBER}</span>
            </a>
            <a href="mailto:info@flyabovesky.com" className="top-bar-item">
              <Mail size={14} className="top-bar-icon" />
              <span>info@flyabovesky.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className={`navbar-wrapper ${isScrolled ? "scrolled" : ""}`}>
        <div className="container navbar-container">
          {/* Brand Logo */}
          <Link to="/" className="navbar-logo" aria-label="Fly Above Sky Consultancy Home">
            <img
              src={logoImg}
              alt="Fly Above Sky Consultancy Logo"
              className="navbar-logo-img"
            />
            <div className="navbar-brand-text">
              <span className="brand-title">
                Fly Above <span>Sky</span>
              </span>
              <span className="brand-tagline">Educational Consultancy</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="nav-menu" aria-label="Primary Navigation">
            <NavLink
              to="/"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              end
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              About Us
            </NavLink>

            <NavLink
              to="/services"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              Our Services
            </NavLink>

            {/* 3D Coverflow Destinations Mega Menu */}
            <div
              ref={dropdownWrapperRef}
              className={`nav-dropdown-wrapper ${destDropdownOpen ? "is-open" : ""}`}
              onMouseEnter={openDropdown}
              onMouseLeave={scheduleCloseDropdown}
            >
              <button
                ref={destTriggerRef}
                type="button"
                className={`nav-link nav-dropdown-link nav-dropdown-trigger ${
                  isDestinationsActive ? "active" : ""
                }`}
                aria-expanded={destDropdownOpen}
                aria-controls="destinations-mega-menu"
                onClick={() => setDestDropdownOpen((prev) => !prev)}
              >
                <span>Our Destinations</span>
                <ChevronDown
                  size={15}
                  className={`nav-dropdown-chevron ${destDropdownOpen ? "rotated" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <DestinationMegaMenu
                isOpen={destDropdownOpen}
                destinations={CENTRAL_DESTINATIONS}
                onClose={closeMegaMenu}
                onMouseEnter={openDropdown}
                onMouseLeave={scheduleCloseDropdown}
              />
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            >
              Contact Us
            </NavLink>
          </nav>

          {/* Desktop Right CTA (Single WhatsApp Free Consultation Button) */}
          <div className="navbar-actions">
            <a
              href={getWhatsAppUrl(buildGeneralInquiryMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-nav-consultation btn-sm"
            >
              <WhatsAppSvg size={16} />
              <span>Free Consultation</span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile navigation menu"
          >
            <Menu size={26} />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`mobile-drawer-overlay ${mobileMenuOpen ? "open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Drawer Content */}
      <div className={`mobile-drawer ${mobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-drawer-header">
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <img src={logoImg} alt="Fly Above Sky Logo" style={{ height: "42px" }} />
            <div>
              <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "var(--color-primary-navy)" }}>
                FLY ABOVE SKY
              </div>
              <div style={{ fontSize: "0.65rem", fontWeight: 700, color: "var(--color-gold)" }}>
                CONSULTANCY
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            style={{ color: "var(--color-primary-navy)" }}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="mobile-nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
            onClick={closeMenus}
            end
          >
            <span>Home</span>
            <ArrowRight size={16} />
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
            onClick={closeMenus}
          >
            <span>About Us</span>
            <ArrowRight size={16} />
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
            onClick={closeMenus}
          >
            <span>Our Services</span>
            <ArrowRight size={16} />
          </NavLink>

          {/* Mobile Destinations 3D Coverflow Accordion */}
          <div className="mobile-dest-group">
            <button
              type="button"
              className="mobile-nav-link mobile-dest-toggle"
              onClick={() => setMobileDestOpen((prev) => !prev)}
              aria-expanded={mobileDestOpen}
            >
              <span>Our Destinations</span>
              <ChevronDown
                size={16}
                style={{
                  transition: "transform 0.25s ease",
                  transform: mobileDestOpen ? "rotate(180deg)" : "none"
                }}
              />
            </button>

            <div className={`mobile-dest-submenu ${mobileDestOpen ? "open" : ""}`}>
              <div className="mobile-dest-coverflow-box">
                <DestinationCoverflow
                  destinations={CENTRAL_DESTINATIONS}
                  isOpen={mobileMenuOpen && mobileDestOpen}
                  isMobile
                  onNavigate={closeMenus}
                />
                <div className="mobile-dest-view-all-wrap">
                  <Link
                    to="/destinations"
                    onClick={closeMenus}
                    className="dest-mega-view-all-btn"
                  >
                    <span>View All Destinations</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <NavLink
            to="/contact"
            className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
            onClick={closeMenus}
          >
            <span>Contact Us</span>
            <ArrowRight size={16} />
          </NavLink>
        </nav>

        <div className="mobile-drawer-footer">
          <div style={{ marginBottom: "1rem" }}>
            <div style={{ fontSize: "0.8rem", color: "var(--color-text-muted)", marginBottom: "0.25rem" }}>
              Direct Counseling Line:
            </div>
            <div style={{ fontWeight: 700, color: "var(--color-primary-navy)", fontSize: "0.95rem" }}>
              {WHATSAPP_DISPLAY_NUMBER}
            </div>
          </div>
          <a
            href={getWhatsAppUrl(buildGeneralInquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-nav-consultation"
            style={{ width: "100%" }}
          >
            <WhatsAppSvg size={18} />
            <span>Free Consultation</span>
          </a>
        </div>
      </div>
    </>
  );
}
