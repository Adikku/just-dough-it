import type { PlannerStep } from "./types";

export const plannerSteps: PlannerStep[] = [
  { id: 1, title: "Weigh Ingredients", description: "Measure flour, water, salt, and yeast precisely using a kitchen scale.", duration: "5 min" },
  { id: 2, title: "Mix Flour & Water", description: "Combine flour and water until no dry flour remains. Don't knead yet.", duration: "5 min" },
  { id: 3, title: "Autolyse Rest", description: "Let the dough rest so the flour fully hydrates and gluten begins to develop.", duration: "20 min" },
  { id: 4, title: "Add Salt & Knead", description: "Add salt and yeast, then knead or stretch-and-fold until smooth and elastic.", duration: "10 min" },
  { id: 5, title: "Bulk Ferment", description: "Cover and let the dough rise at room temperature until doubled in size.", duration: "~2 hrs" },
  { id: 6, title: "Ball & Cold Proof", description: "Divide into balls, shape tightly, and cold-proof in the fridge for flavor development.", duration: "~24 hrs" },
  { id: 7, title: "Bake", description: "Stretch your dough, add toppings, and bake at the highest heat your oven allows.", duration: "10 min" },
];
