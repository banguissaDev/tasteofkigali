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
    name: "Aline U.",
    rating: 5,
    text: "The Salsa Night on Thursday is the best vibe in Kigali! The atmosphere is electric, the cocktails are expert level, and the wood-fired pizza is delicious.",
    date: "1 week ago",
    avatar: "AU",
  },
  {
    id: "r2",
    name: "David K.",
    rating: 5,
    text: "Outstanding fine dining. The fusion of Chinese Dim Sum and local Charcoal Tilapia is brilliant. Located in the best spot of Kimihurura.",
    date: "3 days ago",
    avatar: "DK",
  },
  {
    id: "r3",
    name: "Sarah M.",
    rating: 4,
    text: "Loved the live band during the weekend! The outdoor terrace nooks are beautiful and romantic. Great selection of wines and Jinro specials.",
    date: "2 weeks ago",
    avatar: "SM",
  },
  {
    id: "r4",
    name: "Jean-Paul N.",
    rating: 5,
    text: "Sunday Football Combo is unbeatable. Premium Pepperoni pizza and ice-cold beer while watching the Premier League with high-quality sound and screens.",
    date: "5 days ago",
    avatar: "JP",
  },
  {
    id: "r5",
    name: "Chloe L.",
    rating: 5,
    text: "Amazing Chinese menu! The Sichuan Stir-fry has the perfect amount of heat and spice. Service was attentive and very professional.",
    date: "1 month ago",
    avatar: "CL",
  },
  {
    id: "r6",
    name: "Emmanuel R.",
    rating: 5,
    text: "Beautifully designed space. The low-light ambiance is perfect for dinner dates. The charcoal-grilled meats were cooked to perfection.",
    date: "3 weeks ago",
    avatar: "ER",
  },
];

export const averageRating = 4.8;
export const totalReviews = 156;

