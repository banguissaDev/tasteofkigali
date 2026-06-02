import CTAButton from "./CTAButton";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import { siteConfig } from "@/data/site-config";

export default function CTABanner() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary" id="cta-banner">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {/* Left text */}
          <ScrollAnimationWrapper animation="fade-right" className="text-center md:text-left">
            <p className="font-heading text-xs uppercase tracking-[0.3em] text-white/60 mb-3">
              The Time Restaurant · Kigali
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              Reserve your table{" "}
              <span className="italic font-normal">tonight.</span>
            </h2>
            <p className="text-white/70 text-base mt-4 max-w-md">
              From intimate dinners to vibrant nights out — every evening at The Time is worth remembering.
            </p>
          </ScrollAnimationWrapper>

          {/* Right CTAs */}
          <ScrollAnimationWrapper animation="fade-left" delay={200} className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <CTAButton
              href="/contact#reserve"
              variant="secondary"
              size="lg"
            >
              Reserve a Table
            </CTAButton>
            <CTAButton
              href={siteConfig.whatsappLink}
              variant="outline"
              size="lg"
              external
              className="border-white/50 text-white hover:bg-white hover:text-primary"
            >
              Chat on WhatsApp
            </CTAButton>
          </ScrollAnimationWrapper>

        </div>
      </div>
    </section>
  );
}
