"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import CTAButton from "./CTAButton";


export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;
      const scrollY = window.scrollY;
      bgRef.current.style.transform = `translate3d(0, ${scrollY * 0.3}px, 0)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 overflow-hidden bg-bg-dark">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="container-custom relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* Left Column: Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">

          {/* Main Heading */}
          <h1 className="font-heading text-[2.8rem] sm:text-[3.5rem] lg:text-[4.2rem] xl:text-[4.8rem] leading-[1.05] text-white mb-6 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            Exceptional dining, served.
          </h1>

          {/* Description */}
          <p className="text-white/90 text-base sm:text-lg max-w-md mb-8 leading-relaxed opacity-0 animate-fade-in-up" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              A modern dining house in the heart of Kimihurura where East to West flavors,
              warm hospitality and timeless atmosphere come together for
              evenings worth remembering.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              <CTAButton
                href="/contact#reserve"
                variant="primary"
                size="lg"
              >
                Reserve a Table →
              </CTAButton>
              <CTAButton
                href="/menu"
                variant="outline"
                size="lg"
              >
                View Full Menu
              </CTAButton>
            </div>


          </div>

          {/* Right Column: Hero Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative">
            <div
              ref={bgRef}
              className="relative w-full max-w-[520px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl opacity-0 animate-fade-in-up"
              style={{ animationDelay: "0.3s", animationFillMode: "forwards", willChange: "transform" }}
            >
              <Image
                src="/More than a meal—an experience @THE TIME RESTAURANT & BAR we craft dishes with fresh, local ing.png"
                alt="Dining experience at THE TIME RESTAURANT & BAR"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 520px"
              />
            </div>

            {/* Chef badge */}
            <div className="absolute -bottom-4 right-4 lg:right-0 bg-surface rounded-full px-5 py-3 shadow-lg border border-border-light/50 flex items-center gap-3 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="font-heading font-bold text-primary text-sm">TT</span>
              </div>
              <div>
                <p className="font-heading font-semibold text-text-heading text-sm">Chef&apos;s Selection</p>
                <p className="text-text-light text-xs">Curated daily menu</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
