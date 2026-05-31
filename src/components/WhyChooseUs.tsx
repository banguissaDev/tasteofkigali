import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import SectionHeading from "./SectionHeading";
import { Clock, ChefHat, Zap, Coins } from "lucide-react";

const features = [
  {
    icon: <Clock className="w-10 h-10 mx-auto" />,
    title: "Open 24/7",
    description:
      "Craving food at 3 AM? We've got you. Our kitchen never closes — hot meals ready anytime.",
  },
  {
    icon: <ChefHat className="w-10 h-10 mx-auto" />,
    title: "Authentic Local Taste",
    description:
      "Real Rwandan recipes, local ingredients, and traditional cooking methods passed down generations.",
  },
  {
    icon: <Zap className="w-10 h-10 mx-auto" />,
    title: "Fast Service",
    description:
      "We know you're hungry! Quick preparation and WhatsApp ordering means food in your hands faster.",
  },
  {
    icon: <Coins className="w-10 h-10 mx-auto" />,
    title: "Affordable Prices",
    description:
      "Delicious meals that won't break the bank. Quality local food at prices everyone can enjoy.",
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
            title="Why Choose Taste of Kigali?"
            subtitle="We're not just a restaurant — we're Kigali's most reliable food destination"
            light
          />
        </ScrollAnimationWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <ScrollAnimationWrapper key={feature.title} delay={index * 120}>
              <div className="group text-center p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all duration-500 hover:-translate-y-1">
                <div className="mb-5 text-primary-light transform group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-3">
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
