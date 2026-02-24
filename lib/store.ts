"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { YeastType } from "./calculations";
import type { ActivePlan, Difficulty } from "./types";

const STORAGE_KEY = "just-dough-it-store";

const safeStorage = {
  getItem: (key: string) =>
    typeof window !== "undefined" ? localStorage.getItem(key) : null,
  setItem: (key: string, value: string) => {
    if (typeof window !== "undefined") localStorage.setItem(key, value);
  },
  removeItem: (key: string) => {
    if (typeof window !== "undefined") localStorage.removeItem(key);
  },
};

export interface AppState {
  isAuthenticated: boolean;
  userName: string;
  userEmail: string;
  setAuthenticated: (name: string, email: string) => void;
  logout: () => void;

  hasCompletedOnboarding: boolean;
  skillLevel: Difficulty;
  completeOnboarding: (skill: Difficulty) => void;
  skipOnboarding: () => void;

  isPremium: boolean;
  purchasePremium: () => void;

  favorites: string[];
  toggleFavorite: (id: string) => void;

  measurementUnit: "grams" | "ounces";
  notificationsEnabled: boolean;
  setMeasurementUnit: (unit: "grams" | "ounces") => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setSkillLevel: (level: Difficulty) => void;

  activePlan: ActivePlan | null;
  startPlan: (pizzaId: string | null) => void;
  advanceStep: () => void;
  completePlan: () => void;
  clearPlan: () => void;

  calculatorPizzaId: string | null;
  setCalculatorPizzaId: (id: string | null) => void;

  numberOfBalls: number;
  ballSizeGrams: number;
  hydrationPercent: number;
  saltPercent: number;
  yeastPercent: number;
  yeastType: YeastType;
  setNumberOfBalls: (n: number) => void;
  setBallSizeGrams: (n: number) => void;
  setHydrationPercent: (n: number) => void;
  setSaltPercent: (n: number) => void;
  setYeastPercent: (n: number) => void;
  setYeastType: (t: YeastType) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      userName: "",
      userEmail: "",
      setAuthenticated: (name, email) =>
        set({ isAuthenticated: true, userName: name, userEmail: email }),
      logout: () =>
        set({
          isAuthenticated: false,
          userName: "",
          userEmail: "",
          hasCompletedOnboarding: false,
          favorites: [],
          activePlan: null,
        }),

      hasCompletedOnboarding: false,
      skillLevel: "novice" as Difficulty,
      completeOnboarding: (skill) =>
        set({ hasCompletedOnboarding: true, skillLevel: skill }),
      skipOnboarding: () => set({ hasCompletedOnboarding: true }),

      isPremium: false,
      purchasePremium: () => set({ isPremium: true }),

      favorites: [],
      toggleFavorite: (id) => {
        const current = get().favorites;
        if (current.includes(id)) {
          set({ favorites: current.filter((f) => f !== id) });
        } else {
          set({ favorites: [...current, id] });
        }
      },

      measurementUnit: "grams",
      notificationsEnabled: true,
      setMeasurementUnit: (unit) => set({ measurementUnit: unit }),
      setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
      setSkillLevel: (level) => set({ skillLevel: level }),

      activePlan: null,
      startPlan: (pizzaId) =>
        set({ activePlan: { pizzaId, currentStep: 0, completed: false } }),
      advanceStep: () => {
        const plan = get().activePlan;
        if (plan && !plan.completed) {
          set({ activePlan: { ...plan, currentStep: plan.currentStep + 1 } });
        }
      },
      completePlan: () => {
        const plan = get().activePlan;
        if (plan) {
          set({ activePlan: { ...plan, completed: true } });
        }
      },
      clearPlan: () => set({ activePlan: null }),

      calculatorPizzaId: null,
      setCalculatorPizzaId: (id) => set({ calculatorPizzaId: id }),

      numberOfBalls: 1,
      ballSizeGrams: 300,
      hydrationPercent: 68.6,
      saltPercent: 3.14,
      yeastPercent: 0.14,
      yeastType: "fresh" as YeastType,
      setNumberOfBalls: (n) =>
        set({ numberOfBalls: Math.max(1, Math.min(20, Math.round(n))) }),
      setBallSizeGrams: (n) =>
        set({ ballSizeGrams: Math.max(100, Math.min(500, Math.round(n))) }),
      setHydrationPercent: (n) =>
        set({ hydrationPercent: Math.max(55, Math.min(85, n)) }),
      setSaltPercent: (n) =>
        set({ saltPercent: Math.max(1, Math.min(3.5, n)) }),
      setYeastPercent: (n) =>
        set({ yeastPercent: Math.max(0.05, Math.min(1, n)) }),
      setYeastType: (t) => set({ yeastType: t }),
    }),
    {
      name: STORAGE_KEY,
      storage: {
        getItem: safeStorage.getItem,
        setItem: safeStorage.setItem,
        removeItem: safeStorage.removeItem,
      },
    }
  )
);

export const useDoughStore = useAppStore;
