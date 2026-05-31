export const siteConfig = {
  name: "Taste of Kigali",
  tagline: "Authentic Rwandan Flavors, Any Hour of the Day",
  description:
    "Taste of Kigali is Kigali's most reliable 24/7 restaurant serving authentic, affordable Rwandan meals anytime. Order on WhatsApp or visit us at KG 221 St.",
  url: "https://tasteofkigali.rw",

  // Contact
  phone: "+250 798 970 540",
  whatsappNumber: "250798970540",
  whatsappMessage: "Hi! I'd like to order from Taste of Kigali",
  get whatsappLink() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  email: "info@tasteofkigali.rw",

  // Location
  address: "KG 221 St, Kigali, Rwanda",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Taste+of+Kigali+KG+221+St+Kigali+Rwanda",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15949.5!2d30.06!3d-1.94!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMcKwNTYnMjQuMCJTIDMwwrAwMyczNi4wIkU!5e0!3m2!1sen!2srw!4v1700000000000",
  googleReviewUrl: "https://www.google.com/maps/search/?api=1&query=Taste+of+Kigali+KG+221+St+Kigali+Rwanda",
  googleRating: 3.3,
  googleReviewCount: 42,

  // Hours
  hours: "Open 24/7",
  isAlwaysOpen: true,

  // Social
  social: {
    instagram: "https://instagram.com/tasteofkigali",
    tiktok: "https://tiktok.com/@tasteofkigali",
    facebook: "https://facebook.com/tasteofkigali",
  },

  // SEO
  seo: {
    title: "Taste of Kigali | Best 24/7 Restaurant in Kigali, Rwanda",
    description:
      "Authentic, affordable Rwandan food served 24/7 in Kigali. Order on WhatsApp or visit us at KG 221 St. Brochettes, Isombe, Agatogo & more!",
    keywords: [
      "best restaurant in Kigali",
      "Kigali 24/7 restaurant",
      "Rwandan food Kigali",
      "late night food Kigali",
      "affordable restaurant Kigali",
      "Kigali local food",
      "Taste of Kigali",
      "Rwanda restaurant",
      "brochettes Kigali",
      "isombe",
      "African food Kigali",
    ],
  },

  // Navigation
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;
