import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import ScrollAnimationWrapper from "@/components/ScrollAnimationWrapper";
import { UtensilsCrossed, Music, Sparkles, GlassWater } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the story behind The Time Restaurant Kigali in Kimihurura. Discover our passion for East to West culinary fusion, signature cocktails, and vibrant events.",
  keywords: [
    "about The Time Restaurant",
    "Kimihurura restaurant story",
    "Kigali fine dining fusion",
    "Chinese menu Kigali",
    "Kigali salsa nights",
  ],
};

const values = [
  {
    icon: <UtensilsCrossed className="w-8 h-8 text-primary" />,
    title: "East to West Fusion",
    description: "Our menu is a bridge between Eastern and Western culinary arts, crafted by specialty chefs using authentic ingredients.",
  },
  {
    icon: <Music className="w-8 h-8 text-primary" />,
    title: "Vibrant Culture",
    description: "We are the rhythm of Kigali. Our weekly Salsa nights, live bands, and football screenings create an unmatched social hub.",
  },
  {
    icon: <GlassWater className="w-8 h-8 text-primary" />,
    title: "Signature Mixology",
    description: "From premium wines to creative custom cocktails and Jinro specials, every drink is designed to elevate your night.",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: "Sophisticated Setting",
    description: "Enjoy a low-light indoor lounge or cozy outdoor terrace nooks, providing the perfect ambiance for any occasion.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
            alt="The Time Restaurant ambiance"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="gradient-hero absolute inset-0" />
        </div>
        <div className="relative z-10 text-center px-4 pt-16">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-in-up uppercase tracking-widest">
            Our Story
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto animate-fade-in-up delay-100 font-heading tracking-wide">
            Bridging culinary boundaries in the heart of Kimihurura, Kigali.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-bg-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimationWrapper>
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6 uppercase tracking-wider">
                  Where Taste Meets Time:{" "}
                  <span className="text-gradient">East to West Fusion.</span>
                </h2>
                <div className="space-y-4 text-text-body leading-relaxed text-base">
                  <p>
                    The Time Restaurant was born from a desire to bring a truly unique, premium dining experience to the heart of Kigali. Nestled in the upscale and vibrant neighborhood of Kimihurura, our restaurant serves as a bridge between diverse culinary traditions.
                  </p>
                  <p>
                    Our kitchen concept is built on a harmonious fusion of flavors. We offer a treasure trove of gourmet delights: authentic Chinese Dim Sum and Sichuan stir-fries prepared with traditional spices, alongside artisanal hand-tossed pizzas and premium charcoal-grilled meats and local whole Tilapia fish.
                  </p>
                  <p>
                    But The Time is more than just an exquisite dining experience; it is a destination to experience the vibrant culture of Rwanda. Whether you are seeking an intimate romantic dinner, a lively salsa dance night, or a cozy evening with a signature mixologist cocktail on our terrace, we provide the perfect setting.
                  </p>
                </div>
              </div>
            </ScrollAnimationWrapper>
            <ScrollAnimationWrapper delay={200}>
              <div className="relative h-[400px] sm:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-border-light/40">
                <Image
                  src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=800&q=80"
                  alt="Dine with us at The Time"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollAnimationWrapper>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-bg-warm border-t border-border-light/40">
        <div className="container-custom">
          <ScrollAnimationWrapper>
            <SectionHeading
              title="Our Signature Pillars"
              subtitle="The values that shape our food, drink, and cultural space daily"
            />
          </ScrollAnimationWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <ScrollAnimationWrapper key={value.title} delay={index * 100}>
                <div className="bg-surface p-8 rounded-2xl border border-border-light/40 hover:border-primary/30 transition-all duration-300">
                  <div className="mb-4">{value.icon}</div>
                  <h3 className="font-heading font-bold text-xl text-white mb-3 uppercase tracking-wider">
                    {value.title}
                  </h3>
                  <p className="text-text-body text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollAnimationWrapper>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

