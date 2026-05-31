"use client";

import { useRef } from "react";
import { reviews, averageRating, totalReviews } from "@/data/reviews-data";
import { siteConfig } from "@/data/site-config";
import SectionHeading from "./SectionHeading";
import ReviewCard from "./ReviewCard";
import CTAButton from "./CTAButton";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import { Star } from "lucide-react";

export default function ReviewsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 360;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="section-padding bg-bg-cream" id="reviews">
      <div className="container-custom">
        <ScrollAnimationWrapper>
          <SectionHeading
            title="What Our Customers Say"
            subtitle="Real reviews from real food lovers in Kigali"
          />
        </ScrollAnimationWrapper>

        {/* Rating Summary */}
        <ScrollAnimationWrapper delay={100}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 p-6 rounded-2xl bg-white/80 border border-border-light max-w-lg mx-auto">
            <div className="text-center">
              <p className="font-heading text-5xl font-bold text-text-heading">
                {averageRating}
              </p>
              <div className="flex items-center gap-0.5 mt-1 justify-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(averageRating) ? "text-star" : "text-border-light"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-text-light text-sm mt-1">
                {totalReviews} Google Reviews
              </p>
            </div>
            <div className="hidden sm:block w-px h-16 bg-border-light" />
            <div className="text-center sm:text-left">
              <p className="text-text-body text-sm mb-2">
                Loved by locals & visitors alike
              </p>
              <CTAButton
                href={siteConfig.googleReviewUrl}
                variant="outline"
                size="sm"
                external
                icon={<Star className="w-4 h-4 fill-current" />}
              >
                Leave a Review
              </CTAButton>
            </div>
          </div>
        </ScrollAnimationWrapper>

        {/* Reviews Carousel */}
        <ScrollAnimationWrapper delay={200}>
          <div className="relative">
            {/* Scroll buttons */}
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-border-light flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 hidden md:flex cursor-pointer"
              aria-label="Scroll reviews left"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-border-light flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 hidden md:flex cursor-pointer"
              aria-label="Scroll reviews right"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Scrollable reviews */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide px-1 snap-x snap-mandatory"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {reviews.map((review) => (
                <div key={review.id} className="snap-start">
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
}
