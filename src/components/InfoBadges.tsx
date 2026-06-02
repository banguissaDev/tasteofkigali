"use client";

import { useEffect, useRef } from "react";
import { Clock, MapPin, Utensils, Star } from "lucide-react";

const badges = [
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Open Today",
    subtitle: "11:00 – 23:00",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Kimihurura",
    subtitle: "Kigali, Rwanda",
  },
  {
    icon: <Utensils className="w-5 h-5" />,
    title: "East to West",
    subtitle: "Fusion · Sourced",
  },
  {
    icon: <Star className="w-5 h-5" />,
    title: "4.8 Rating",
    subtitle: "150+ reviews",
  },
];

export default function InfoBadges() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("active");
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-8 bg-bg-warm border-t border-border-light/40">
      <div className="container-custom">
        <div
          ref={ref}
          className="flex flex-wrap items-center justify-center gap-4 lg:gap-6 stagger-children"
        >
          {badges.map((badge) => (
            <div
              key={badge.title}
              className="flex items-center gap-3 px-6 py-3 rounded-full border border-border-light bg-surface hover:border-primary/30 hover:shadow-md transition-all duration-300 cursor-default"
            >
              <span className="text-primary">{badge.icon}</span>
              <div>
                <p className="font-heading font-semibold text-text-heading text-sm leading-tight">
                  {badge.title}
                </p>
                <p className="text-text-light text-xs">{badge.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
