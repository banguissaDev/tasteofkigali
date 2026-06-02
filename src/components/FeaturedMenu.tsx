import { menuItems } from "@/data/menu-data";
import MenuCard from "./MenuCard";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import CTAButton from "./CTAButton";
import { ArrowUpRight } from "lucide-react";

export default function FeaturedMenu() {
  const featuredItems = menuItems.filter((item) => item.isBestSeller).slice(0, 4);

  return (
    <section className="section-padding bg-bg-dark border-t border-border-light/40" id="signature-dishes">
      <div className="container-custom">
        <ScrollAnimationWrapper>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-border-light/40 pb-6">
            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-wider m-0 leading-none">
              Signature Dishes
            </h2>
            <p className="text-white/60 font-medium max-w-sm md:text-right text-sm sm:text-base m-0 leading-snug">
              A hand-picked selection of our finest East to West fusion dishes, crafted to perfection.
            </p>
          </div>
        </ScrollAnimationWrapper>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-12">
          {featuredItems.map((item, index) => (
            <ScrollAnimationWrapper key={item.id} delay={index * 100}>
              <MenuCard item={item} index={index} />
            </ScrollAnimationWrapper>
          ))}
        </div>

        <ScrollAnimationWrapper delay={400}>
          <div className="flex justify-center">
            <CTAButton
              href="/menu"
              variant="primary"
              size="lg"
              icon={<ArrowUpRight className="w-5 h-5" />}
            >
              View Full Menu
            </CTAButton>
          </div>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
}

