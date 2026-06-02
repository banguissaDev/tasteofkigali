"use client";

import { useEffect, useRef, ReactNode } from "react";

interface ParallaxSectionProps {
  children: ReactNode;
  /** Parallax background image URL */
  backgroundImage: string;
  /** Parallax speed factor: 0 = fixed, 0.5 = half speed, 1 = normal scroll */
  speed?: number;
  /** Overlay gradient/color */
  overlay?: string;
  /** Additional CSS class for the section */
  className?: string;
  /** Section height */
  height?: string;
  /** Parallax direction */
  direction?: "up" | "down";
  id?: string;
}

export default function ParallaxSection({
  children,
  backgroundImage,
  speed = 0.5,
  overlay = "linear-gradient(180deg, rgba(9,8,6,0.7) 0%, rgba(9,8,6,0.4) 50%, rgba(9,8,6,0.8) 100%)",
  className = "",
  height = "auto",
  direction = "up",
  id,
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    if (!section || !bg) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const rect = section.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const sectionCenter = rect.top + rect.height / 2;
          const viewportCenter = windowHeight / 2;
          const offset = (sectionCenter - viewportCenter) * speed;
          const translateY = direction === "up" ? -offset : offset;
          bg.style.transform = `translate3d(0, ${translateY}px, 0) scale(1.2)`;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed, direction]);

  return (
    <section
      ref={sectionRef}
      className={`relative overflow-hidden ${className}`}
      style={{ minHeight: height }}
      id={id}
    >
      {/* Parallax background layer */}
      <div
        ref={bgRef}
        className="absolute inset-[-20%] z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          willChange: "transform",
        }}
      />
      {/* Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: overlay }}
      />
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
