import type { Metadata } from "next";
import MenuPageClient from "./MenuPageClient";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the premium fusion menu at The Time Restaurant Kigali — authentic Chinese dim sum, Sichuan stir-fries, hand-tossed artisanal pizzas, and charcoal grills in Kimihurura.",
  keywords: [
    "The Time Restaurant menu",
    "Chinese food Kigali",
    "artisanal pizza Kigali",
    "charcoal grills Kigali",
    "Kimihurura restaurant menu",
  ],
};

export default function MenuPage() {
  return <MenuPageClient />;
}

