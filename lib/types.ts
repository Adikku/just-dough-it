export type Difficulty = "novice" | "intermediate" | "pro";

export interface Pizza {
  id: string;
  name: string;
  description: string;
  difficulty: Difficulty;
  tags: string[];
  ingredients: string[];
  isPremium: boolean;
  image: string;
  prepTime: string;
  cookTemp: string;
}

export interface PlannerStep {
  id: number;
  title: string;
  description: string;
  duration: string;
}

export interface ActivePlan {
  pizzaId: string | null;
  currentStep: number;
  completed: boolean;
}
