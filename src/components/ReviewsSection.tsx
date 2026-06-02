"use client";

import { reviews } from "@/data/reviews-data";
import { siteConfig } from "@/data/site-config";
import CTAButton from "./CTAButton";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import { Star, Quote } from "lucide-react";

export default function ReviewsSection() {
  return (
    <section className="section-padding bg-bg-dark" id="reviews">
      <div className="container-custom">
        <ScrollAnimationWrapper animation="fade-up">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary/60" />
            <span className="font-heading text-xs uppercase tracking-[0.25em] text-primary">
              Testimonials
            </span>
          </div>
        </ScrollAnimationWrapper>

        <ScrollAnimationWrapper animation="fade-up" delay={100}>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] text-text-heading leading-tight mb-12">
            What our guests{" "}
            <span className="italic text-primary font-normal">say.</span>
          </h2>
        </ScrollAnimationWrapper>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {reviews.slice(0, 3).map((review, index) => (
            <ScrollAnimationWrapper key={review.id} animation="fade-up" delay={index * 120}>
              <div className="p-6 sm:p-8 rounded-2xl bg-surface border border-border-light hover:border-primary/20 hover:shadow-lg transition-all duration-500 h-full flex flex-col">
                {/* Quote icon */}
                <Quote className="w-8 h-8 text-primary/20 mb-4 rotate-180" />

                {/* Review text */}
                <p className="text-text-body text-sm leading-relaxed flex-1 mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Reviewer info */}
                <div className="flex items-center justify-between pt-4 border-t border-border-light/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-heading font-bold text-primary text-sm">
                        {review.avatar}
                      </span>
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-text-heading text-sm">
                        {review.name}
                      </p>
                      <p className="text-text-light text-xs">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-secondary fill-secondary" />
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>

        {/* Rating summary */}
        <ScrollAnimationWrapper animation="fade-up" delay={400}>
          <div className="text-center">
            <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full bg-surface border border-border-light">
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-secondary fill-secondary" />
                ))}
              </div>

              <CTAButton
                href={siteConfig.googleReviewUrl}
                variant="ghost"
                size="sm"
                external
              >
                Leave a Review →
              </CTAButton>
            </div>
          </div>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
}
