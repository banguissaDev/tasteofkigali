"use client";

import { useState } from "react";
import Image from "next/image";
import {
  menuItems,
  categoryLabels,
  categoryDescriptions,
  type MenuCategory,
} from "@/data/menu-data";
import MenuCard from "@/components/MenuCard";
import ScrollAnimationWrapper from "@/components/ScrollAnimationWrapper";

const predefinedOrder: MenuCategory[] = [
  "chinese",
  "pizza",
  "grills",
  "bar",
];

const categories = predefinedOrder.filter((cat) =>
  menuItems.some((item) => item.category === cat)
);

export default function MenuPageClient() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "all">(
    "all"
  );

  const filteredItems =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1544025162-d76694265947?w=1920&q=80"
            alt="Delicious food spread"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="gradient-hero absolute inset-0" />
        </div>
        <div className="relative z-10 text-center pt-16 px-4">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 uppercase tracking-widest">
            Our Menu
          </h1>
          <p className="text-white/80 text-lg max-w-xl mx-auto font-heading tracking-wide">
            Embark on a gastronomic adventure. Our menu is a treasure trove of gourmet delights, impeccably crafted to tantalize your taste buds.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-20 z-30 bg-bg-dark/95 backdrop-blur-lg border-b border-border-light/40 shadow-md">
        <div className="container-custom py-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1" style={{ scrollbarWidth: "none" }}>
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-5 py-2.5 rounded-full font-heading font-semibold text-xs uppercase tracking-widest whitespace-nowrap transition-all duration-300 cursor-pointer ${
                activeCategory === "all"
                  ? "gradient-primary text-white shadow-md shadow-primary/25"
                  : "bg-surface text-black border border-border-light/40 hover:bg-primary/10 hover:text-primary"
              }`}
            >
              All Delights
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-heading font-semibold text-xs uppercase tracking-widest whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  activeCategory === cat
                    ? "gradient-primary text-white shadow-md shadow-primary/25"
                    : "bg-surface text-black border border-border-light/40 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="section-padding bg-bg-dark" id="menu-items">
        <div className="container-custom">
          {activeCategory !== "all" && (
            <ScrollAnimationWrapper>
              <div className="text-center mb-10">
                <h2 className="font-heading text-3xl font-bold text-white mb-2 uppercase tracking-wider">
                  {categoryLabels[activeCategory]}
                </h2>
                <p className="text-text-body">
                  {categoryDescriptions[activeCategory]}
                </p>
              </div>
            </ScrollAnimationWrapper>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => (
              <ScrollAnimationWrapper key={item.id} delay={index * 60}>
                <MenuCard item={item} index={index} />
              </ScrollAnimationWrapper>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-text-light text-lg">
                No items found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

