"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/data/site-config";
import CTAButton from "./CTAButton";
import { Home, Utensils, Calendar, Info, Phone, MessageCircle } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getMobileIcon = (label: string) => {
    switch (label) {
      case "Home":
        return <Home className="w-5 h-5 mb-0.5" />;
      case "Menu":
        return <Utensils className="w-5 h-5 mb-0.5" />;
      case "Events":
        return <Calendar className="w-5 h-5 mb-0.5" />;
      case "About":
        return <Info className="w-5 h-5 mb-0.5" />;
      case "Contact":
        return <Phone className="w-5 h-5 mb-0.5" />;
      default:
        return <Home className="w-5 h-5 mb-0.5" />;
    }
  };

  return (
    <>
      {/* Top Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-surface/95 backdrop-blur-md border-b border-border-light/60 shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group" id="nav-logo">
              <div className="relative h-10 w-10 sm:h-12 sm:w-12">
                <Image
                  src="/the_time_logo.jpg"
                  alt="The Time Restaurant logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8">
              {siteConfig.navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-body text-sm font-medium transition-colors duration-200 hover:text-primary ${
                    pathname === link.href ? "text-primary" : "text-text-body"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <CTAButton href="/contact#reserve" variant="primary" size="md">
                Reserve a Table
              </CTAButton>
            </div>

            {/* Mobile Top Right CTA */}
            <div className="block md:hidden">
              <CTAButton href="/contact#reserve" variant="primary" size="sm">
                Reserve
              </CTAButton>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 w-full max-w-full overflow-hidden bg-surface/95 backdrop-blur-xl border-t border-border-light/60 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]"
        style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      >
        <div className="flex items-center justify-between h-16 px-0">
          {siteConfig.navLinks
            .filter((link) => link.label !== "Contact")
            .map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`w-1/5 min-w-0 flex flex-col items-center justify-center h-full transition-colors ${
                    isActive ? "text-primary" : "text-text-light hover:text-primary"
                  }`}
                >
                  {getMobileIcon(link.label)}
                  <span className="text-[10px] font-medium tracking-wide truncate">
                    {link.label}
                  </span>
                </Link>
              );
            })}
          {/* WhatsApp Icon */}
          <a
            href={siteConfig.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-1/5 min-w-0 flex flex-col items-center justify-center h-full transition-colors text-[#25D366] hover:text-[#1DA851]"
          >
            <MessageCircle className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-medium tracking-wide truncate">
              WhatsApp
            </span>
          </a>
        </div>
      </nav>
    </>
  );
}
