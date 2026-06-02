import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import SectionHeading from "./SectionHeading";
import { Globe, Wine, Music, Sparkles } from "lucide-react";

const features = [
  {
    icon: <Globe className="w-10 h-10 mx-auto" />,
    title: "Global Cuisine",
    description:
      "From authentic Chinese Dim Sum to hand-tossed Italian pizzas and premium charcoal-grilled meats.",
  },
  {
    icon: <Wine className="w-10 h-10 mx-auto" />,
    title: "Signature Cocktails",
    description:
      "Let our expert mixologists guide you through diverse flavors, from classic Jinro to creative custom cocktails.",
  },
  {
    icon: <Music className="w-10 h-10 mx-auto" />,
    title: "Vibrant Events",
    description:
      "Experience the rhythm of Kigali with our weekly Salsa nights, live bands, and exclusive VIP events.",
  },
  {
    icon: <Sparkles className="w-10 h-10 mx-auto" />,
    title: "Premium Ambiance",
    description:
      "Spacious indoor dining and cozy outdoor terrace nooks in the heart of Kimihurura, Kigali.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding gradient-dark relative overflow-hidden" id="why-us">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <ScrollAnimationWrapper>
          <SectionHeading
            title="The Experience at The Time"
            subtitle="Fine dining, vibrant social scenes, and exceptional fusion cuisine"
            light
          />
        </ScrollAnimationWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <ScrollAnimationWrapper key={feature.title} delay={index * 120}>
              <div className="group text-center p-6 sm:p-8 rounded-2xl bg-surface border border-border-light hover:bg-surface-elevated hover:border-primary/30 transition-all duration-500 hover:-translate-y-1">
                <div className="mb-5 text-primary transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-3 uppercase tracking-wider">
                  {feature.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}

