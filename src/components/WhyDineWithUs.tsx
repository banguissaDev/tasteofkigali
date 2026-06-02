import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import { Sparkles, Flame, Globe, Music } from "lucide-react";

const reasons = [
  {
    icon: <Sparkles className="w-7 h-7" />,
    title: "Seasonal & Sourced",
    description:
      "We source the freshest local ingredients daily, ensuring every plate celebrates Rwanda's finest produce alongside imported specialties.",
  },
  {
    icon: <Flame className="w-7 h-7" />,
    title: "Chef's Crafted Menu",
    description:
      "Our chefs blend East to West culinary traditions — from authentic Chinese Dim Sum to charcoal-grilled meats and artisanal pizzas.",
  },
  {
    icon: <Globe className="w-7 h-7" />,
    title: "Warm Atmosphere",
    description:
      "Spacious indoor dining and cozy outdoor terrace nooks, designed for intimate dinners, celebrations, and unforgettable evenings.",
  },
  {
    icon: <Music className="w-7 h-7" />,
    title: "Curated Vibes",
    description:
      "Weekly Salsa nights, live bands every weekend, and Sunday football screenings — there's always something happening at The Time.",
  },
];

export default function WhyDineWithUs() {
  return (
    <section className="section-padding bg-bg-dark" id="why-us">
      <div className="container-custom">
        <ScrollAnimationWrapper animation="fade-up">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary/60" />
            <span className="font-heading text-xs uppercase tracking-[0.25em] text-primary">
              Why Guests Choose Us
            </span>
          </div>
        </ScrollAnimationWrapper>

        <ScrollAnimationWrapper animation="fade-up" delay={100}>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] text-text-heading leading-tight mb-12">
            Why guests dine{" "}
            <span className="italic text-primary font-normal">with us.</span>
          </h2>
        </ScrollAnimationWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <ScrollAnimationWrapper
              key={reason.title}
              animation="fade-up"
              delay={index * 120}
            >
              <div className="group p-6 sm:p-8 rounded-2xl bg-surface border border-border-light hover:border-primary/30 hover:shadow-lg transition-all duration-500 hover:-translate-y-1 h-full">
                <div className="mb-5 text-primary group-hover:scale-110 transition-transform duration-300 inline-block">
                  {reason.icon}
                </div>
                <h3 className="font-heading font-semibold text-lg text-text-heading mb-3">
                  {reason.title}
                </h3>
                <p className="text-text-light text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
