export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatar: string;
}

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Jean Pierre M.",
    rating: 5,
    text: "Best brochettes in Kigali! I come here after work at 2 AM and the food is always fresh. Love that they're open 24/7.",
    date: "2 weeks ago",
    avatar: "JP",
  },
  {
    id: "r2",
    name: "Grace U.",
    rating: 4,
    text: "The isombe and rice is just like my mama makes. Very authentic Rwandan taste. Affordable prices too!",
    date: "1 month ago",
    avatar: "GU",
  },
  {
    id: "r3",
    name: "Patrick N.",
    rating: 4,
    text: "Great spot for late night food. The agatogo is amazing and the service is always friendly. My go-to place!",
    date: "3 weeks ago",
    avatar: "PN",
  },
  {
    id: "r4",
    name: "Diane K.",
    rating: 5,
    text: "Took my friends from abroad here and they loved the local food experience. The buffet plate is unbeatable value.",
    date: "1 week ago",
    avatar: "DK",
  },
  {
    id: "r5",
    name: "Emmanuel H.",
    rating: 3,
    text: "Good food quality for the price. The goat brochettes are excellent. Sometimes the wait can be long during peak hours.",
    date: "2 months ago",
    avatar: "EH",
  },
  {
    id: "r6",
    name: "Sarah T.",
    rating: 4,
    text: "I order on WhatsApp every week — super easy! The fresh juice and samosas are my favorites. Always consistent.",
    date: "5 days ago",
    avatar: "ST",
  },
  {
    id: "r7",
    name: "Claude B.",
    rating: 3,
    text: "Solid local restaurant. The sambaza is crispy and delicious. Nice that they're always open when I need a meal.",
    date: "1 month ago",
    avatar: "CB",
  },
  {
    id: "r8",
    name: "Ange M.",
    rating: 5,
    text: "This is my favorite restaurant in Kigali! The mélange plate is so filling and the Fanta Citron is always cold. ❤️",
    date: "3 days ago",
    avatar: "AM",
  },
];

export const averageRating = 3.3;
export const totalReviews = 42;
