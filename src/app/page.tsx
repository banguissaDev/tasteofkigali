import HeroSection from "@/components/HeroSection";
import TickerTape from "@/components/TickerTape";
import FeaturedMenu from "@/components/FeaturedMenu";
import WhyChooseUs from "@/components/WhyChooseUs";
import LocationSection from "@/components/LocationSection";
import ReviewsSection from "@/components/ReviewsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TickerTape />
      <FeaturedMenu />
      <WhyChooseUs />
      <LocationSection />
      <ReviewsSection />
    </>
  );
}
