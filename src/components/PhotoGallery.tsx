"use client";

import Image from "next/image";
import ScrollAnimationWrapper from "./ScrollAnimationWrapper";

const photos = [
  {
    src: "/More than a meal—an experience @THE TIME RESTAURANT & BAR we craft dishes with fresh, local ing.png",
    alt: "More than a meal - an experience",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/More than a meal—an experience @THE TIME RESTAURANT & BAR we craft dishes with fresh, local ing (1).png",
    alt: "Dining experience 1",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/More than a meal—an experience @THE TIME RESTAURANT & BAR we craft dishes with fresh, local ing (2).png",
    alt: "Dining experience 2",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/More than a meal—an experience @THE TIME RESTAURANT & BAR we craft dishes with fresh, local ing (3).png",
    alt: "Dining experience 3",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/More than a meal—an experience @THE TIME RESTAURANT & BAR we craft dishes with fresh, local ing (4).png",
    alt: "Dining experience 4",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/RAGOUT DE CHEVRE @THE TIME RESTAURANT&BAR meatlover kigalirwanda kigalirestaurant.png",
    alt: "Ragout de Chevre",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/goat_supreme_combo.png",
    alt: "Goat Supreme Combo",
    span: "col-span-1 row-span-1",
  },
];

export default function PhotoGallery() {
  return (
    <section className="section-padding bg-bg-warm" id="gallery">
      <div className="container-custom">
        <ScrollAnimationWrapper animation="fade-up">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-primary/60" />
            <span className="font-heading text-xs uppercase tracking-[0.25em] text-primary">
              Gallery
            </span>
          </div>
        </ScrollAnimationWrapper>

        <ScrollAnimationWrapper animation="fade-up" delay={100}>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.8rem] text-text-heading leading-tight mb-12">
            Step into the{" "}
            <span className="italic text-primary font-normal">experience.</span>
          </h2>
        </ScrollAnimationWrapper>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {photos.map((photo, index) => (
            <ScrollAnimationWrapper
              key={photo.alt}
              animation="scale-up"
              delay={index * 80}
              className={photo.span}
            >
              <div className="relative w-full h-full min-h-[180px] sm:min-h-[200px] rounded-xl overflow-hidden group cursor-pointer img-parallax-hover">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              </div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}
