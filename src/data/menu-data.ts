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

export type MenuCategory = "breakfast" | "lunch" | "dinner" | "snacks" | "drinks";

export const categoryLabels: Record<MenuCategory, string> = {
  breakfast: "Breakfast",
  lunch: "Lunch",
  dinner: "Dinner",
  snacks: "Snacks",
  drinks: "Drinks",
};

export const categoryDescriptions: Record<MenuCategory, string> = {
  breakfast: "Start your day with our hearty breakfast options",
  lunch: "Filling and flavorful midday meals",
  dinner: "Evening favorites grilled to perfection",
  snacks: "Quick bites for any time of day",
  drinks: "Refreshing beverages to complete your meal",
};

export const menuItems: MenuItem[] = [
  {
    id: "french-fries-salad",
    name: "French Fries with Salad",
    description: "Crispy golden french fries served with a fresh, seasoned garden salad.",
    price: 2500,
    category: "snacks",
    image: "/french_fries_with_salad.png",
    isBestSeller: true,
  },
  {
    id: "beef-pilau",
    name: "Beef Pilau",
    description: "Fragrant, spiced rice cooked with tender beef chunks and aromatic East African spices.",
    price: 3000,
    category: "lunch",
    image: "/beef_pilau.png",
    isBestSeller: true,
  },
  {
    id: "chicken-pilau",
    name: "Chicken Pilau",
    description: "Aromatic spiced rice cooked with succulent chicken pieces and traditional spices.",
    price: 3000,
    category: "lunch",
    image: "/chicken_pilau.png",
  },
  {
    id: "arrabbiata-penne",
    name: "Arrabbiata Penne",
    description: "Penne pasta tossed in a spicy, fiery tomato sauce with garlic and fresh herbs.",
    price: 5000,
    category: "dinner",
    image: "/arrabbiata_penne.png",
  },
  {
    id: "carbonara",
    name: "Carbonara",
    description: "Creamy pasta dish with rich egg sauce, cheese, and crispy bacon or smoked beef.",
    price: 3500,
    category: "dinner",
    image: "/carbonara.png",
  },
  {
    id: "beef-spaghetti",
    name: "Beef Spaghetti",
    description: "Savory spaghetti pasta topped with a rich, seasoned minced beef bolognese sauce.",
    price: 3500,
    category: "dinner",
    image: "/beef_spaghetti.png",
  },
  {
    id: "chicken-royal-combo",
    name: "Chicken Royal Combo Platter",
    description: "A royal feast featuring succulent grilled chicken, crispy sides, and fresh signature salad.",
    price: 25000,
    category: "dinner",
    image: "/chicken_royal_combo.png",
    isBestSeller: true,
  },
  {
    id: "goat-supreme-combo",
    name: "Goat Supreme Combo Platter",
    description: "Our ultimate signature platter with tender grilled goat meat, roasted potatoes, and traditional sides.",
    price: 30000,
    category: "dinner",
    image: "/goat_supreme_combo.png",
    isBestSeller: true,
  },
];

export const bestSellers = menuItems.filter((item) => item.isBestSeller);

export const menuByCategory = (category: MenuCategory) =>
  menuItems.filter((item) => item.category === category);

export const formatPrice = (price: number): string => {
  return `RWF ${price.toLocaleString("en-US")}`;
};

