import type { Pizza } from "./types";

export const pizzas: Pizza[] = [
  {
    id: "margherita",
    name: "Margherita Classica",
    description: "The timeless Italian classic. Simple ingredients, perfect technique, unforgettable flavor.",
    difficulty: "novice",
    tags: ["Novice", "Summer evenings"],
    ingredients: ["San Marzano tomatoes", "Fresh mozzarella", "Fresh basil", "Extra virgin olive oil", "Sea salt"],
    isPremium: false,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
    prepTime: "24-48h",
    cookTemp: "450-500°F",
  },
  {
    id: "pepperoni",
    name: "Pepperoni",
    description: "America's favorite. Crispy pepperoni cups with stretchy mozzarella on a perfect crust.",
    difficulty: "novice",
    tags: ["Novice", "American style"],
    ingredients: ["Pepperoni", "Low-moisture mozzarella", "Tomato sauce", "Oregano", "Garlic powder"],
    isPremium: false,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&q=80",
    prepTime: "24h",
    cookTemp: "475°F",
  },
  {
    id: "bbq-chicken",
    name: "BBQ Chicken",
    description: "Smoky BBQ sauce, tender chicken, red onions, and cilantro on a golden crust.",
    difficulty: "novice",
    tags: ["Novice", "Crowd pleaser"],
    ingredients: ["BBQ sauce", "Grilled chicken", "Red onion", "Cilantro", "Smoked gouda", "Mozzarella"],
    isPremium: false,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80",
    prepTime: "24h",
    cookTemp: "450°F",
  },
  {
    id: "veggie",
    name: "Garden Veggie",
    description: "A rainbow of roasted vegetables on a crispy, herb-infused crust.",
    difficulty: "intermediate",
    tags: ["Intermediate", "Vegetarian"],
    ingredients: ["Bell peppers", "Zucchini", "Mushrooms", "Red onion", "Olives", "Feta", "Tomato sauce"],
    isPremium: false,
    image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=800&q=80",
    prepTime: "24h",
    cookTemp: "475°F",
  },
  {
    id: "hawaiian",
    name: "Hawaiian",
    description: "The controversial classic. Sweet pineapple meets salty ham on a perfect dough.",
    difficulty: "novice",
    tags: ["Novice", "Sweet & savory"],
    ingredients: ["Ham", "Pineapple", "Mozzarella", "Tomato sauce"],
    isPremium: false,
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
    prepTime: "24h",
    cookTemp: "450°F",
  },
  {
    id: "burrata-prosciutto",
    name: "Burrata & Prosciutto",
    description: "Creamy burrata, silky prosciutto di Parma, and peppery arugula. Pure elegance.",
    difficulty: "pro",
    tags: ["Pro", "Date night"],
    ingredients: ["Burrata", "Prosciutto di Parma", "Arugula", "Cherry tomatoes", "Balsamic glaze", "Extra virgin olive oil"],
    isPremium: true,
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800&q=80",
    prepTime: "48-72h",
    cookTemp: "500°F+",
  },
  {
    id: "truffle-mushroom",
    name: "Truffle Mushroom",
    description: "Wild mushroom medley with truffle oil and fontina on a perfectly blistered crust.",
    difficulty: "pro",
    tags: ["Pro", "Gourmet"],
    ingredients: ["Mixed wild mushrooms", "Truffle oil", "Fontina cheese", "Thyme", "Garlic", "Parmesan"],
    isPremium: true,
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    prepTime: "48h",
    cookTemp: "500°F",
  },
  {
    id: "nduja-honey",
    name: "Nduja & Honey",
    description: "Spicy 'nduja sausage drizzled with hot honey. The perfect sweet-heat combination.",
    difficulty: "intermediate",
    tags: ["Intermediate", "Spicy"],
    ingredients: ["Nduja", "Hot honey", "Fresh mozzarella", "Calabrian chili", "Basil"],
    isPremium: true,
    image: "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?w=800&q=80",
    prepTime: "24-48h",
    cookTemp: "475°F",
  },
];

export function getPizzaById(id: string): Pizza | undefined {
  return pizzas.find((p) => p.id === id);
}

export function filterPizzas(query: string, difficulty: string | null): Pizza[] {
  let filtered = pizzas;
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }
  if (difficulty && difficulty !== "all") {
    filtered = filtered.filter((p) => p.difficulty === difficulty);
  }
  return filtered;
}
