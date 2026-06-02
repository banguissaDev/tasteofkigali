import Image from "next/image";
import { menuItems, formatPrice } from "@/data/menu-data";
import CTAButton from "./CTAButton";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";
import { ArrowUpRight } from "lucide-react";

export default function SignatureDishes() {
  const featuredItems = menuItems.filter((item) => item.isBestSeller).slice(0, 4);

  return (
    <section className="section-padding bg-bg-warm" id="signature-dishes">
      <div className="container-custom">
        {/* Header row */}
        <ScrollAnimationWrapper animation="fade-up">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary/60" />
            <span className="font-heading text-xs uppercase tracking-[0.25em] text-primary">
              Signature Dishes
            </span>
          </div>
        </ScrollAnimationWrapper>

        <ScrollAnimationWrapper animation="fade-up" delay={100}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] text-text-heading leading-tight">
              Our signature{" "}
              <span className="italic text-primary font-normal">favorites.</span>
            </h2>
            <CTAButton
              href="/menu"
              variant="outline"
              size="md"
              icon={<ArrowUpRight className="w-4 h-4" />}
            >
              Explore Menu
            </CTAButton>
          </div>
        </ScrollAnimationWrapper>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredItems.map((item, index) => (
            <ScrollAnimationWrapper key={item.id} animation="fade-up" delay={index * 120}>
              <div className="group cursor-pointer">
                {/* Image */}
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden mb-4 img-parallax-hover">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-heading font-bold text-lg">THE TIME</span>
                    </div>
                  )}
                </div>

                {/* Text */}
                <div>
                  <span className="font-heading text-[10px] uppercase tracking-[0.2em] text-primary/70 font-semibold">
                    {item.category === "chinese" ? "Chef's Special" :
                     item.category === "pizza" ? "Signature" :
                     item.category === "grills" ? "House Favorite" : "Seasonal"}
                  </span>
                  <div className="flex items-baseline justify-between mt-1">
                    <h3 className="font-heading text-lg text-text-heading font-semibold leading-tight group-hover:text-primary transition-colors">
                      {item.name}
                    </h3>
                    <span className="font-heading text-primary text-base font-semibold ml-2 whitespace-nowrap">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="text-text-light text-sm mt-2 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
