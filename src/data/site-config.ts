export const siteConfig = {
  name: "The Time Restaurant Kigali",
  tagline: "Exquisite Fine Dining Experience, East to West Flavors",
  description:
    "The Time Restaurant in Kimihurura, Kigali, offers a premium fine dining fusion menu (Chinese cuisine, artisanal pizzas, African grills) and a vibrant nightlife with Salsa nights and live bands.",
  url: "https://thetimerestaurantkigali.com",

  // Contact
  phone: "+250 787 946 400",
  whatsappNumber: "250787946400",
  whatsappMessage: "Hi! I'd like to make a reservation or order from The Time Restaurant Kigali",
  get whatsappLink() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  email: "thetimerestaurantkigali@gmail.com",

  // Location
  address: "2 KG 680 St, Kimihurura, Kigali, Rwanda",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=2+KG+680+St+Kimihurura+Kigali+Rwanda",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3987.4143493489816!2d30.0768652!3d-1.9482939!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x19dca42410a526ab%3A0xe54e60655d9d71fa!2sKimihurura%2C%20Kigali%2C%20Rwanda!5e0!3m2!1sen!2srw!4v1700000000000",
  googleReviewUrl: "https://www.google.com/maps/search/?api=1&query=The+Time+Restaurant+Kimihurura+Kigali+Rwanda",
  googleRating: 4.8,
  googleReviewCount: 156,

  // Hours
  hours: "Open Daily for Breakfast, Lunch, Dinner & Late Night Drinks",
  isAlwaysOpen: false,

  // Social
  social: {
    instagram: "https://instagram.com/thetimerestaurantkigali",
    tiktok: "https://tiktok.com/@thetimerestaurantkigali",
    facebook: "https://facebook.com/thetimerestaurantkigali",
  },

  // SEO
  seo: {
    title: "The Time Restaurant Kigali | Premium Fine Dining & Events in Kimihurura",
    description:
      "Experience premium fine dining in Kimihurura, Kigali. Authentic Chinese menu, artisanal pizzas, charcoal grills, cocktails, Salsa nights, and live bands.",
    keywords: [
      "The Time Restaurant Kigali",
      "best restaurant in Kigali",
      "fine dining Kigali",
      "Kimihurura restaurants",
      "Chinese menu Kigali",
      "artisanal pizza Kigali",
      "charcoal grills Kigali",
      "Salsa night Kigali",
      "live band Kigali",
      "premium cocktails Kigali",
      "Rwanda fine dining",
    ],
  },

  // Navigation
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Menu", href: "/menu" },
    { label: "Events", href: "/events" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

