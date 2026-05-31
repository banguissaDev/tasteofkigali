import type { Metadata } from "next";
import MenuPageClient from "./MenuPageClient";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the full menu at Taste of Kigali — authentic Rwandan breakfast, lunch, dinner, snacks and drinks. Affordable prices, served 24/7. Order on WhatsApp!",
  keywords: [
    "Taste of Kigali menu",
    "Rwandan food menu",
    "Kigali restaurant menu",
    "brochettes",
    "isombe",
    "agatogo",
    "affordable food Kigali",
  ],
};

export default function MenuPage() {
  return <MenuPageClient />;
}
