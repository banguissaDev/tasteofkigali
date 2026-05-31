"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site-config";
import CTAButton from "./CTAButton";
export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu when page changes (asynchronously to avoid cascading renders)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMobileMenuOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-cream border-b border-border-light">
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group" id="nav-logo">
            <span className="font-heading font-bold text-3xl tracking-wide text-text-heading">
              TASTE OF KIGALI
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-heading font-medium text-lg uppercase tracking-wider transition-colors duration-200 hover:text-primary ${
                  pathname === link.href ? "text-primary" : "text-text-heading"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <CTAButton
              href={siteConfig.whatsappLink}
              variant="primary"
              size="md"
              external
            >
              Order Online
            </CTAButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-text-heading hover:bg-black/5"
            id="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 rounded-full bg-text-heading transition-all duration-300 ${
                  isMobileMenuOpen ? "rotate-45 translate-y-2.5" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 rounded-full bg-text-heading transition-all duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 rounded-full bg-text-heading transition-all duration-300 ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-20 bg-bg-cream z-40 transition-transform duration-300 md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center gap-8 pt-16 px-8">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-heading text-3xl uppercase tracking-wider transition-colors ${
                pathname === link.href ? "text-primary" : "text-text-heading hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4">
            <CTAButton
              href={siteConfig.whatsappLink}
              variant="primary"
              size="lg"
              external
            >
              Order Online
            </CTAButton>
          </div>
        </div>
      </div>
    </nav>
  );
}
