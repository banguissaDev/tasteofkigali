"use client";

import { useEffect, useRef, ReactNode } from "react";

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** The text reveal animation style */
  variant?: "slide-up" | "char-fade" | "word-fade" | "line-slide";
}

export default function TextReveal({
  children,
  className = "",
  delay = 0,
  variant = "slide-up",
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.classList.add("text-reveal-active");
            }, delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`text-reveal text-reveal-${variant} ${className}`}
    >
      <div className="text-reveal-inner">
        {children}
      </div>
    </div>
  );
}
