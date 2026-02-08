"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { YeastType } from "./calculations";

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

export interface DoughState {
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

const defaults = {
  numberOfBalls: 1,
  ballSizeGrams: 300,
  hydrationPercent: 68.6,
  saltPercent: 3.14,
  yeastPercent: 0.14,
  yeastType: "fresh" as YeastType,
};

export const useDoughStore = create<DoughState>()(
  persist(
    (set) => ({
      ...defaults,
      setNumberOfBalls: (n) => set({ numberOfBalls: Math.max(1, Math.min(20, Math.round(n))) }),
      setBallSizeGrams: (n) => set({ ballSizeGrams: Math.max(100, Math.min(500, Math.round(n))) }),
      setHydrationPercent: (n) => set({ hydrationPercent: Math.max(55, Math.min(85, n)) }),
      setSaltPercent: (n) => set({ saltPercent: Math.max(1, Math.min(3.5, n)) }),
      setYeastPercent: (n) => set({ yeastPercent: Math.max(0.05, Math.min(1, n)) }),
      setYeastType: (t) => set({ yeastType: t }),
    }),
    { name: STORAGE_KEY, storage: { getItem: safeStorage.getItem, setItem: safeStorage.setItem, removeItem: safeStorage.removeItem } }
  )
);
