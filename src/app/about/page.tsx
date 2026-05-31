import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import ScrollAnimationWrapper from "@/components/ScrollAnimationWrapper";
import { UtensilsCrossed, Clock, Handshake, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn the story behind Taste of Kigali. Discover our commitment to authentic Rwandan flavors, fresh ingredients, and serving the community 24/7.",
  keywords: [
    "about Taste of Kigali",
    "our story",
    "Rwandan restaurant history",
    "Kigali local food mission",
  ],
};

const values = [
  {
    icon: <UtensilsCrossed className="w-8 h-8 text-primary" />,
    title: "Authentic Flavors",
    description: "We never compromise on traditional recipes. Every dish is cooked just like it is at home, using time-honored methods.",
  },
  {
    icon: <Clock className="w-8 h-8 text-primary" />,
    title: "Always Available",
    description: "Hunger doesn't have opening hours. We're committed to being here for Kigali whenever you need a hearty meal.",
  },
  {
    icon: <Handshake className="w-8 h-8 text-primary" />,
    title: "Community First",
    description: "We source our ingredients locally to support Rwandan farmers and keep our prices accessible for everyone.",
  },
  {
    icon: <Sparkles className="w-8 h-8 text-primary" />,
    title: "Fresh & Quality",
    description: "Our kitchen runs non-stop, meaning food is constantly being prepared fresh. No stale ingredients, ever.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1920&q=80"
            alt="Restaurant interior"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="gradient-hero absolute inset-0" />
        </div>
        <div className="relative z-10 text-center px-4 pt-16">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 animate-fade-in-up">
            Our Story
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto animate-fade-in-up delay-100">
            Serving the heart and soul of Rwandan cuisine to the people of Kigali,
            any hour of the day or night.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-bg-warm">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimationWrapper>
              <div>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold text-text-heading mb-6">
                  Born from a simple idea:{" "}
                  <span className="text-gradient">Good food shouldn&apos;t sleep.</span>
                </h2>
                <div className="space-y-4 text-text-body leading-relaxed">
                  <p>
                    Kigali is a city that never stops moving. From early-morning
                    commuters to late-night workers, the heartbeat of our city
                    is constant. Yet, finding a comforting, authentic, and
                    affordable meal late at night or very early in the morning
                    was a challenge.
                  </p>
                  <p>
                    That&apos;s why we started <strong>Taste of Kigali</strong>. We wanted to
                    create a haven on KG 221 St where anyone could walk in—or
                    send a quick WhatsApp message—and get a steaming plate of
                    Isombe, tender Goat Brochettes, or a fulfilling Mélange, no
                    matter what the clock said.
                  </p>
                  <p>
                    We aren&apos;t just a restaurant; we are a reliable part of your
                    daily routine. Whether it&apos;s your morning tea and mandazi, a
                    quick lunchtime getaway, or a 3 AM post-work feast, our
                    kitchen is always warm, and our doors are always open.
                  </p>
                </div>
              </div>
            </ScrollAnimationWrapper>
            <ScrollAnimationWrapper delay={200}>
              <div className="relative h-[400px] sm:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-border-light">
                <Image
                  src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800&q=80"
                  alt="Chef cooking"
                  fill
                  className="object-cover"
                />
              </div>
            </ScrollAnimationWrapper>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-bg-cream">
        <div className="container-custom">
          <ScrollAnimationWrapper>
            <SectionHeading
              title="What We Stand For"
              subtitle="The core values that guide our kitchen and our service"
            />
          </ScrollAnimationWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <ScrollAnimationWrapper key={value.title} delay={index * 100}>
                <div className="bg-surface p-8 rounded-2xl shadow-sm border border-border-light hover:shadow-md transition-shadow">
                  <div className="mb-4">{value.icon}</div>
                  <h3 className="font-heading font-bold text-xl text-text-heading mb-3">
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
