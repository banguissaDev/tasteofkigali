"use client";

import { useEffect, useRef, ReactNode } from "react";

export type ScrollAnimation =
  | "fade-up"
  | "fade-down"
  | "fade-left"
  | "fade-right"
  | "scale-up"
  | "rotate-in"
  | "blur-in"
  | "slide-up-rotate"
  | "clip-reveal"
  | "counter-slide";

interface ScrollAnimationWrapperProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  animation?: ScrollAnimation;
  duration?: number;
  threshold?: number;
  once?: boolean;
  stagger?: number;
  tag?: keyof JSX.IntrinsicElements;
}

const animationClasses: Record<ScrollAnimation, { hidden: string; visible: string }> = {
  "fade-up": {
    hidden: "opacity-0 translate-y-[60px]",
    visible: "opacity-100 translate-y-0",
  },
  "fade-down": {
    hidden: "opacity-0 -translate-y-[60px]",
    visible: "opacity-100 translate-y-0",
  },
  "fade-left": {
    hidden: "opacity-0 -translate-x-[80px]",
    visible: "opacity-100 translate-x-0",
  },
  "fade-right": {
    hidden: "opacity-0 translate-x-[80px]",
    visible: "opacity-100 translate-x-0",
  },
  "scale-up": {
    hidden: "opacity-0 scale-[0.8]",
    visible: "opacity-100 scale-100",
  },
  "rotate-in": {
    hidden: "opacity-0 rotate-[8deg] scale-[0.9]",
    visible: "opacity-100 rotate-0 scale-100",
  },
  "blur-in": {
    hidden: "opacity-0 blur-[12px] scale-[0.95]",
    visible: "opacity-100 blur-0 scale-100",
  },
  "slide-up-rotate": {
    hidden: "opacity-0 translate-y-[80px] rotate-[3deg]",
    visible: "opacity-100 translate-y-0 rotate-0",
  },
  "clip-reveal": {
    hidden: "opacity-0 [clip-path:inset(100%_0_0_0)]",
    visible: "opacity-100 [clip-path:inset(0_0_0_0)]",
  },
  "counter-slide": {
    hidden: "opacity-0 translate-x-[100px] -skew-x-[6deg]",
    visible: "opacity-100 translate-x-0 skew-x-0",
  },
};

export default function ScrollAnimationWrapper({
  children,
  className = "",
  delay = 0,
  animation = "fade-up",
  duration = 800,
  threshold = 0.1,
  once = true,
  tag: Tag = "div",
}: ScrollAnimationWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              el.classList.remove(...animationClasses[animation].hidden.split(" "));
              el.classList.add(...animationClasses[animation].visible.split(" "));
            }, delay);
            if (once) observer.unobserve(el);
          } else if (!once) {
            el.classList.remove(...animationClasses[animation].visible.split(" "));
            el.classList.add(...animationClasses[animation].hidden.split(" "));
          }
        });
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, animation, threshold, once]);

  return (
    <Tag
      ref={ref as any}
      className={`${animationClasses[animation].hidden} transition-all ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform, opacity, filter",
      }}
    >
      {children}
    </Tag>
  );
}
