export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export type MenuCategory = "chinese" | "pizza" | "grills" | "bar";

export const categoryLabels: Record<MenuCategory, string> = {
  chinese: "Authentic Chinese & Rice",
  pizza: "Pastas & Pizzas",
  grills: "Premium Grills & Stews",
  bar: "Cocktails & Drinks",
};

export const categoryDescriptions: Record<MenuCategory, string> = {
  chinese: "Experience the rich culinary traditions of the East alongside our flavorful local rice dishes",
  pizza: "Classic stone-baked pizzas and perfectly prepared authentic Italian pastas",
  grills: "Savor the premium taste of charcoal-grilled meats, tender poultry, and rich stews",
  bar: "Where every sip is packed with creative mixology and laid-back vibes",
};

export const menuItems: MenuItem[] = [
  // Chinese & Rice
  {
    id: "chicken-pilau",
    name: "Aromatic Chicken Pilau",
    description: "Fluffy spiced rice cooked slowly with tender chicken, fresh herbs, and served with a side of local kachumbari.",
    price: 7500,
    category: "chinese",
    image: "/chicken_pilau.png",
    isBestSeller: true,
  },
  {
    id: "beef-pilau",
    name: "Classic Beef Pilau",
    description: "Perfectly seasoned fragrant rice infused with spices and slow-cooked with tender beef chunks.",
    price: 8000,
    category: "chinese",
    image: "/beef_pilau.png",
    isNew: true,
  },
  {
    id: "signature-fried-rice",
    name: "Signature Fried Rice",
    description: "Wok-tossed premium grains glowing with rich flavors, eggs, scallions, and chef's selection of seasonings.",
    price: 6500,
    category: "chinese",
    image: "/chicken_pilau.png",
    isBestSeller: false,
  },

  // Pastas & Pizzas
  {
    id: "beef-spaghetti",
    name: "Spaghetti Bolognese",
    description: "Al dente spaghetti tossed in a rich, slow-simmered minced beef tomato ragù, finished with parmesan.",
    price: 8500,
    category: "pizza",
    image: "/beef_spaghetti.png",
    isBestSeller: true,
  },
  {
    id: "arrabbiata-penne",
    name: "Penne all'Arrabbiata",
    description: "Tender penne pasta in a spicy tomato sauce, garlic, and fresh red chili peppers, garnished with parsley.",
    price: 7000,
    category: "pizza",
    image: "/arrabbiata_penne.png",
  },
  {
    id: "carbonara",
    name: "Spaghetti alla Carbonara",
    description: "Classic creamy pasta made with egg yolk, pecorino cheese, cured pork, and freshly cracked black pepper.",
    price: 9000,
    category: "pizza",
    image: "/carbonara.png",
    isNew: true,
  },

  // Grills & Stews
  {
    id: "ragout-de-chevre",
    name: "Ragoût de Chèvre (Goat Stew)",
    description: "Our legendary goat stew, slow-cooked in rich local Rwandan spices, tomatoes, and vegetables until melt-in-your-mouth tender.",
    price: 12000,
    category: "grills",
    image: "/RAGOUT DE CHEVRE @THE TIME RESTAURANT&BAR meatlover kigalirwanda kigalirestaurant.png",
    isBestSeller: true,
  },
  {
    id: "goat-supreme-combo",
    name: "Goat Supreme Combo",
    description: "A premium combination platter of juicy grilled goat meat, perfectly seasoned sides, and fresh green salad.",
    price: 15000,
    category: "grills",
    image: "/goat_supreme_combo.png",
    isBestSeller: true,
  },
  {
    id: "chicken-royal-combo",
    name: "Chicken Royal Combo",
    description: "Charcoal-grilled half chicken basted with house marinade, served with golden french fries and side salad.",
    price: 14000,
    category: "grills",
    image: "/chicken_royal_combo.png",
    isNew: true,
  },
  {
    id: "french-fries-salad",
    name: "French Fries & Fresh Salad",
    description: "Crispy, golden hand-cut potatoes served with a refreshing seasonal garden salad and house dressing.",
    price: 5000,
    category: "grills",
    image: "/french_fries_with_salad.png",
  },

  // Bar
  {
    id: "creative-cocktails",
    name: "Kigali Summer Cocktail",
    description: "Our resident mixologist's signature cocktail featuring locally sourced passionfruit, lime, and premium spirits.",
    price: 7500,
    category: "bar",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=800&q=80",
    isNew: true,
  },
  {
    id: "jinro-specials",
    name: "Flavored Jinro Soju Bottle",
    description: "Explore diverse, refreshing flavors of Korean Jinro Soju, from classic original to modern strawberry or grape twists.",
    price: 9000,
    category: "bar",
    image: "https://images.unsplash.com/photo-1601063411432-b3f27f2c6c1a?w=800&q=80",
  },
];

export const bestSellers = menuItems.filter((item) => item.isBestSeller);

export const menuByCategory = (category: MenuCategory) =>
  menuItems.filter((item) => item.category === category);

export const formatPrice = (price: number): string => {
  return `RWF ${price.toLocaleString("en-US")}`;
};
