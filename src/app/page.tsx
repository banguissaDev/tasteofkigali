import HeroSection from "@/components/HeroSection";
import InfoBadges from "@/components/InfoBadges";
import OurStory from "@/components/OurStory";
import SignatureDishes from "@/components/SignatureDishes";
import WhyDineWithUs from "@/components/WhyDineWithUs";
import PhotoGallery from "@/components/PhotoGallery";
import ReviewsSection from "@/components/ReviewsSection";
import EventsSection from "@/components/EventsSection";
import FAQSection from "@/components/FAQSection";
import CTABanner from "@/components/CTABanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <InfoBadges />
      <OurStory />
      <SignatureDishes />
      <WhyDineWithUs />
      <PhotoGallery />
      <ReviewsSection />
      <EventsSection />
      <FAQSection />
      <CTABanner />
    </>
  );
}
