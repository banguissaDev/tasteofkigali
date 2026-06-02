"use client";

import Image from "next/image";
import CTAButton from "./CTAButton";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import AnimatedCounter from "./AnimatedCounter";
import { Leaf, BookOpen, Wine, Flame } from "lucide-react";

const features = [
  { icon: <Leaf className="w-4 h-4" />, text: "Fresh local ingredients" },
  { icon: <BookOpen className="w-4 h-4" />, text: "Hand-crafted daily menus" },
  { icon: <Wine className="w-4 h-4" />, text: "Curated cocktail selection" },
  { icon: <Flame className="w-4 h-4" />, text: "Premium charcoal grills" },
];

export default function OurStory() {
  return (
    <section className="section-padding bg-bg-dark" id="our-story">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">

          {/* Left: Image with counter overlay */}
          <ScrollAnimationWrapper animation="fade-right" className="w-full lg:w-1/2">
            <div className="relative">
              <div className="relative aspect-[4/5] w-full max-w-[480px] rounded-[2rem] overflow-hidden shadow-xl">
                <Image
                  src="/More than a meal—an experience @THE TIME RESTAURANT & BAR we craft dishes with fresh, local ing (1).png"
                  alt="THE TIME RESTAURANT & BAR ambiance and signature style"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 480px"
                />
              </div>

              {/* Counter badge overlay */}
              <div className="absolute -bottom-6 -right-4 lg:right-4 bg-surface rounded-2xl px-6 py-5 shadow-xl border border-border-light/50">
                <p className="font-heading text-4xl font-bold text-primary leading-none">
                  <AnimatedCounter target={5} suffix="+" />
                </p>
                <p className="text-text-light text-sm mt-1 max-w-[140px] leading-snug">
                  years crafting unforgettable evenings in Kigali
                </p>
              </div>
            </div>
          </ScrollAnimationWrapper>

          {/* Right: Text content */}
          <div className="w-full lg:w-1/2">
            <ScrollAnimationWrapper animation="fade-up" delay={100}>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-primary/60" />
                <span className="font-heading text-xs uppercase tracking-[0.25em] text-primary">
                  Our Story
                </span>
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animation="fade-up" delay={200}>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] leading-[1.15] text-text-heading mb-6">
                A place where flavor meets{" "}
                <span className="italic text-primary font-normal">atmosphere.</span>
              </h2>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animation="fade-up" delay={300}>
              <p className="text-text-body text-base leading-relaxed mb-8 max-w-lg">
                The Time Restaurant is a love letter to culinary fusion, slow craftsmanship
                and warm Rwandan hospitality. Every dish is composed by hand, every table
                set with intention, and every guest welcomed like family. From the sizzle of our charcoal grills
                to the artistry of our Chinese cuisine, we bring East to West right here in Kimihurura.
              </p>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animation="fade-up" delay={400}>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {features.map((feature) => (
                  <div key={feature.text} className="flex items-center gap-2.5">
                    <span className="text-primary">{feature.icon}</span>
                    <span className="text-text-body text-sm font-medium">{feature.text}</span>
                  </div>
                ))}
              </div>
            </ScrollAnimationWrapper>

            <ScrollAnimationWrapper animation="fade-up" delay={500}>
              <CTAButton href="/about" variant="primary" size="md">
                Read Our Story
              </CTAButton>
            </ScrollAnimationWrapper>
          </div>

        </div>
      </div>
    </section>
  );
}
