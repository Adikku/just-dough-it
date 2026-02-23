# Just Dough It — Prototype Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a clickable prototype with all 24 screens from the UX design as a mobile-first responsive Next.js web app for user testing.

**Architecture:** Page-per-screen with Next.js App Router. Route groups `(auth)`, `(onboarding)`, `(app)` organize the flow. Zustand store (persisted to localStorage) manages mock auth, favorites, premium status, planner state. Existing calculator math preserved. All data is mock/local — no backend.

**Tech Stack:** Next.js 14, Tailwind CSS 3.4, Zustand 4.5, Framer Motion 11, Outfit font (Google Fonts)

**Reference:** Design doc at `docs/plans/2026-02-23-prototype-design.md`, UX designs in `design/ux.pen`

---

## Task 1: Foundation — Design Tokens & Font

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`

**Step 1: Update Tailwind config with design tokens**

Replace `tailwind.config.ts` entirely:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      colors: {
        primary: "#F5F4F1",
        surface: "#FFFFFF",
        muted: "#EDECEA",
        elevated: "#FAFAF8",
        "accent-green": "#3D8A5A",
        "accent-green-light": "#C8F0D8",
        "accent-green-dark": "#4D9B6A",
        "accent-warm": "#D89575",
        "text-primary": "#1A1918",
        "text-secondary": "#6D6C6A",
        "text-tertiary": "#9C9B99",
        "border-subtle": "#E5E4E1",
        "border-strong": "#D1D0CD",
        "blue-light": "#E8F0FE",
        "blue-border": "#B8D4F0",
        "green-light": "#E8F5E9",
        "green-border": "#A5D6A7",
        "status-warning": "#D4A64A",
      },
      spacing: {
        touch: "44px",
      },
      minHeight: {
        touch: "44px",
      },
      minWidth: {
        touch: "44px",
      },
    },
  },
  plugins: [],
};

export default config;
```

**Step 2: Update globals.css**

Replace `app/globals.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground: #1A1918;
  --background: #F5F4F1;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

body {
  color: var(--foreground);
  background: var(--background);
  min-height: 100dvh;
}

.safe-bottom {
  padding-bottom: env(safe-area-inset-bottom, 0);
}
```

**Step 3: Update root layout with Outfit font**

Replace `app/layout.tsx`:

```tsx
import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Just Dough It",
  description: "Your personal pizza dough companion",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-sans antialiased min-h-dvh bg-primary text-text-primary">
        {children}
      </body>
    </html>
  );
}
```

**Step 4: Verify — run dev server**

Run: `npm run dev`
Expected: App builds without errors. Page shows with beige (#F5F4F1) background and Outfit font.

**Step 5: Run existing tests**

Run: `npm run test`
Expected: All existing calculator tests pass (calculations.ts is untouched).

**Step 6: Commit**

```bash
git add tailwind.config.ts app/globals.css app/layout.tsx
git commit -m "feat: add design tokens, Outfit font, and updated globals"
```

---

## Task 2: Types & Mock Data

**Files:**
- Create: `lib/types.ts`
- Create: `lib/pizzas.ts`
- Create: `lib/planner.ts`

**Step 1: Create shared types**

Create `lib/types.ts`:

```ts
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
```

**Step 2: Create pizza mock data**

Create `lib/pizzas.ts`:

```ts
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
```

**Step 3: Create planner step data**

Create `lib/planner.ts`:

```ts
import type { PlannerStep } from "./types";

export const plannerSteps: PlannerStep[] = [
  {
    id: 1,
    title: "Weigh Ingredients",
    description: "Measure flour, water, salt, and yeast precisely using a kitchen scale.",
    duration: "5 min",
  },
  {
    id: 2,
    title: "Mix Flour & Water",
    description: "Combine flour and water until no dry flour remains. Don't knead yet.",
    duration: "5 min",
  },
  {
    id: 3,
    title: "Autolyse Rest",
    description: "Let the dough rest so the flour fully hydrates and gluten begins to develop.",
    duration: "20 min",
  },
  {
    id: 4,
    title: "Add Salt & Knead",
    description: "Add salt and yeast, then knead or stretch-and-fold until smooth and elastic.",
    duration: "10 min",
  },
  {
    id: 5,
    title: "Bulk Ferment",
    description: "Cover and let the dough rise at room temperature until doubled in size.",
    duration: "~2 hrs",
  },
  {
    id: 6,
    title: "Ball & Cold Proof",
    description: "Divide into balls, shape tightly, and cold-proof in the fridge for flavor development.",
    duration: "~24 hrs",
  },
  {
    id: 7,
    title: "Bake",
    description: "Stretch your dough, add toppings, and bake at the highest heat your oven allows.",
    duration: "10 min",
  },
];
```

**Step 4: Commit**

```bash
git add lib/types.ts lib/pizzas.ts lib/planner.ts
git commit -m "feat: add types, mock pizza data, and planner steps"
```

---

## Task 3: Extend Zustand Store

**Files:**
- Modify: `lib/store.ts`

**Step 1: Rewrite store with all new state slices**

Replace `lib/store.ts` entirely. Preserve all existing calculator fields and setters, add new slices:

```ts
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
  // Auth (mock)
  isAuthenticated: boolean;
  userName: string;
  userEmail: string;
  setAuthenticated: (name: string, email: string) => void;
  logout: () => void;

  // Onboarding
  hasCompletedOnboarding: boolean;
  skillLevel: Difficulty;
  completeOnboarding: (skill: Difficulty) => void;
  skipOnboarding: () => void;

  // Premium
  isPremium: boolean;
  purchasePremium: () => void;

  // Favorites
  favorites: string[];
  toggleFavorite: (id: string) => void;

  // Settings
  measurementUnit: "grams" | "ounces";
  notificationsEnabled: boolean;
  setMeasurementUnit: (unit: "grams" | "ounces") => void;
  setNotificationsEnabled: (enabled: boolean) => void;
  setSkillLevel: (level: Difficulty) => void;

  // Planner
  activePlan: ActivePlan | null;
  startPlan: (pizzaId: string | null) => void;
  advanceStep: () => void;
  completePlan: () => void;
  clearPlan: () => void;

  // Calculator context
  calculatorPizzaId: string | null;
  setCalculatorPizzaId: (id: string | null) => void;

  // Existing dough calculator state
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
      // Auth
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

      // Onboarding
      hasCompletedOnboarding: false,
      skillLevel: "novice" as Difficulty,
      completeOnboarding: (skill) =>
        set({ hasCompletedOnboarding: true, skillLevel: skill }),
      skipOnboarding: () => set({ hasCompletedOnboarding: true }),

      // Premium
      isPremium: false,
      purchasePremium: () => set({ isPremium: true }),

      // Favorites
      favorites: [],
      toggleFavorite: (id) => {
        const current = get().favorites;
        if (current.includes(id)) {
          set({ favorites: current.filter((f) => f !== id) });
        } else {
          set({ favorites: [...current, id] });
        }
      },

      // Settings
      measurementUnit: "grams",
      notificationsEnabled: true,
      setMeasurementUnit: (unit) => set({ measurementUnit: unit }),
      setNotificationsEnabled: (enabled) =>
        set({ notificationsEnabled: enabled }),
      setSkillLevel: (level) => set({ skillLevel: level }),

      // Planner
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

      // Calculator context
      calculatorPizzaId: null,
      setCalculatorPizzaId: (id) => set({ calculatorPizzaId: id }),

      // Existing calculator defaults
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

// Keep backward-compatible alias
export const useDoughStore = useAppStore;
```

**Step 2: Update existing test imports if needed**

The test file `lib/calculations.test.ts` only imports from `./calculations`, not from `./store`, so no changes needed.

**Step 3: Run tests**

Run: `npm run test`
Expected: All existing tests pass.

**Step 4: Commit**

```bash
git add lib/store.ts
git commit -m "feat: extend store with auth, favorites, planner, settings state"
```

---

## Task 4: Shared Components — Toast & TabBar

**Files:**
- Create: `components/Toast.tsx`
- Create: `components/TabBar.tsx`

**Step 1: Create Toast component**

Create `components/Toast.tsx`:

```tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface ToastProps {
  message: string;
  visible: boolean;
  onDismiss: () => void;
  duration?: number;
  icon?: React.ReactNode;
}

export function Toast({ message, visible, onDismiss, duration = 3000, icon }: ToastProps) {
  useEffect(() => {
    if (visible) {
      const timer = setTimeout(onDismiss, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-24 left-4 right-4 z-50 flex items-center gap-3 rounded-2xl bg-text-primary px-5 py-4 shadow-lg"
        >
          {icon && <span className="text-lg">{icon}</span>}
          <div className="flex-1">
            <p className="text-sm font-semibold text-white">{message}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

**Step 2: Create TabBar component**

Create `components/TabBar.tsx`:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/gallery", label: "Gallery", icon: GalleryIcon },
  { href: "/calculator", label: "Calculator", icon: CalculatorIcon },
  { href: "/favorites", label: "Favorites", icon: FavoritesIcon },
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border-subtle bg-surface safe-bottom">
      <div className="mx-auto flex max-w-md items-center justify-around py-2">
        {tabs.map((tab) => {
          const isActive = pathname.startsWith(tab.href);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-1 px-4 py-1 text-xs transition-colors ${
                isActive
                  ? "text-accent-green font-semibold"
                  : "text-text-tertiary"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              <tab.icon active={isActive} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

function GalleryIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function CalculatorIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <line x1="8" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="10" y2="10" /><line x1="14" y1="10" x2="16" y2="10" />
      <line x1="8" y1="14" x2="10" y2="14" /><line x1="14" y1="14" x2="16" y2="14" />
      <line x1="8" y1="18" x2="16" y2="18" />
    </svg>
  );
}

function FavoritesIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill={active ? "currentColor" : "none"} stroke="currentColor" strokeWidth={active ? 2.5 : 2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
```

**Step 3: Commit**

```bash
git add components/Toast.tsx components/TabBar.tsx
git commit -m "feat: add Toast notification and TabBar components"
```

---

## Task 5: Shared Components — PizzaCard & FilterPills

**Files:**
- Create: `components/PizzaCard.tsx`
- Create: `components/FilterPills.tsx`

**Step 1: Create PizzaCard**

Create `components/PizzaCard.tsx`:

```tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Pizza } from "@/lib/types";
import { useAppStore } from "@/lib/store";

interface PizzaCardProps {
  pizza: Pizza;
  showHeart?: boolean;
}

export function PizzaCard({ pizza, showHeart }: PizzaCardProps) {
  const isPremium = useAppStore((s) => s.isPremium);
  const isLocked = pizza.isPremium && !isPremium;

  return (
    <Link href={isLocked ? `/paywall?pizza=${pizza.id}` : `/pizza/${pizza.id}`}>
      <motion.div
        whileTap={{ scale: 0.98 }}
        className="relative overflow-hidden rounded-2xl bg-surface shadow-sm"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={pizza.image}
            alt={pizza.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
          {isLocked && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <div className="rounded-full bg-white/90 p-2">
                <LockIcon />
              </div>
            </div>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-text-primary text-sm">{pizza.name}</h3>
          <p className="text-xs text-text-tertiary capitalize">{pizza.difficulty}</p>
        </div>
        {showHeart && (
          <div className="absolute top-2 right-2">
            <HeartBadge pizzaId={pizza.id} />
          </div>
        )}
      </motion.div>
    </Link>
  );
}

function HeartBadge({ pizzaId }: { pizzaId: string }) {
  const favorites = useAppStore((s) => s.favorites);
  const isFav = favorites.includes(pizzaId);

  return (
    <div className={`rounded-full p-1.5 ${isFav ? "text-red-500" : "text-white"}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1918" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
```

**Step 2: Create FilterPills**

Create `components/FilterPills.tsx`:

```tsx
"use client";

import { motion } from "framer-motion";

const filters = [
  { value: "all", label: "All" },
  { value: "novice", label: "Novice" },
  { value: "intermediate", label: "Intermediate" },
  { value: "pro", label: "Pro" },
];

interface FilterPillsProps {
  active: string;
  onChange: (value: string) => void;
}

export function FilterPills({ active, onChange }: FilterPillsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {filters.map((filter) => {
        const isActive = active === filter.value;
        return (
          <motion.button
            key={filter.value}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(filter.value)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-accent-green text-white"
                : "bg-surface text-text-secondary border border-border-subtle"
            }`}
          >
            {filter.label}
          </motion.button>
        );
      })}
    </div>
  );
}
```

**Step 3: Commit**

```bash
git add components/PizzaCard.tsx components/FilterPills.tsx
git commit -m "feat: add PizzaCard and FilterPills components"
```

---

## Task 6: Clean Up Old Files & Set Up Route Groups

**Files:**
- Delete: `app/page.tsx`
- Delete: `app/toppings/page.tsx`
- Delete: `components/BottomNav.tsx`
- Delete: `components/DoughProperties.tsx`
- Delete: `components/PropertyInput.tsx`
- Delete: `components/PropertyDetails.tsx`
- Delete: `components/RecipeView.tsx`
- Keep: `components/BottomSheet.tsx` (reusable drawer)
- Create: `app/(auth)/layout.tsx` (minimal, no tab bar)
- Create: `app/(onboarding)/layout.tsx` (minimal, no tab bar)
- Create: `app/(app)/layout.tsx` (with TabBar)

**Step 1: Remove old files**

```bash
rm app/page.tsx app/toppings/page.tsx
rm components/BottomNav.tsx components/DoughProperties.tsx components/PropertyInput.tsx components/PropertyDetails.tsx components/RecipeView.tsx
```

**Step 2: Create auth route group layout**

Create `app/(auth)/layout.tsx`:

```tsx
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-primary">{children}</div>;
}
```

**Step 3: Create onboarding route group layout**

Create `app/(onboarding)/layout.tsx`:

```tsx
export default function OnboardingLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-primary">{children}</div>;
}
```

**Step 4: Create app route group layout with TabBar**

Create `app/(app)/layout.tsx`:

```tsx
import { TabBar } from "@/components/TabBar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-primary pb-20">
      {children}
      <TabBar />
    </div>
  );
}
```

**Step 5: Verify — run dev server**

Run: `npm run dev`
Expected: App compiles (may show 404 since no pages exist yet in route groups, but no build errors).

**Step 6: Commit**

```bash
git add -A
git commit -m "refactor: set up route groups, remove old components"
```

---

## Task 7: Auth Flow — Splash Screen

**Files:**
- Create: `app/(auth)/page.tsx`

**Step 1: Build splash screen**

Create `app/(auth)/page.tsx`:

```tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";

export default function SplashPage() {
  const router = useRouter();
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const hasCompletedOnboarding = useAppStore((s) => s.hasCompletedOnboarding);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace(hasCompletedOnboarding ? "/gallery" : "/onboarding/1");
      } else {
        router.replace("/signup");
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [isAuthenticated, hasCompletedOnboarding, router]);

  const handleTap = () => {
    if (isAuthenticated) {
      router.replace(hasCompletedOnboarding ? "/gallery" : "/onboarding/1");
    } else {
      router.replace("/signup");
    }
  };

  return (
    <div
      className="flex min-h-dvh flex-col items-center justify-center px-8"
      onClick={handleTap}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-green">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M20 4 L36 36 L4 36 Z" fill="white" opacity="0.9" />
            <circle cx="22" cy="20" r="3" fill="white" opacity="0.6" />
            <circle cx="16" cy="28" r="2" fill="white" opacity="0.6" />
          </svg>
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-primary">Just Dough It</h1>
          <p className="mt-2 text-text-secondary">Start with the end in mind</p>
        </div>

        <div className="flex gap-2">
          <div className="h-2 w-2 rounded-full bg-accent-green" />
          <div className="h-2 w-2 rounded-full bg-border-subtle" />
          <div className="h-2 w-2 rounded-full bg-border-subtle" />
        </div>
      </motion.div>
    </div>
  );
}
```

**Step 2: Verify — run dev server, navigate to /**

Run: `npm run dev`
Expected: Splash screen shows with pizza icon, title, subtitle, dots. Auto-redirects to /signup after 2s.

**Step 3: Commit**

```bash
git add app/\(auth\)/page.tsx
git commit -m "feat: add splash screen with auto-redirect"
```

---

## Task 8: Auth Flow — Sign Up & Login

**Files:**
- Create: `app/(auth)/signup/page.tsx`
- Create: `app/(auth)/login/page.tsx`

**Step 1: Build Sign Up page**

Create `app/(auth)/signup/page.tsx`:

```tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";

export default function SignUpPage() {
  const router = useRouter();
  const setAuthenticated = useAppStore((s) => s.setAuthenticated);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = email.split("@")[0] || "Pizza Lover";
    setAuthenticated(name, email || "user@example.com");
    router.push("/onboarding/1");
  };

  return (
    <div className="flex min-h-dvh flex-col justify-center px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Create Account</h1>
          <p className="mt-2 text-text-secondary">Sign up to start your pizza journey</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-primary">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-surface px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-primary">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-surface px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white active:bg-accent-green-dark"
          >
            Sign Up
          </button>
        </form>

        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-border-subtle" />
          <span className="text-xs text-text-tertiary">or</span>
          <div className="h-px flex-1 bg-border-subtle" />
        </div>

        <div className="space-y-3">
          <button
            onClick={handleSubmit}
            className="flex w-full items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-surface py-3.5 text-sm font-medium text-text-primary"
          >
            <span className="text-lg">G</span> Continue with Google
          </button>
          <button
            onClick={handleSubmit}
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-text-primary py-3.5 text-sm font-medium text-white"
          >
            <span className="text-lg"></span> Continue with Apple
          </button>
        </div>

        <p className="text-center text-sm text-text-secondary">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-accent-green">
            Log In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
```

**Step 2: Build Login page**

Create `app/(auth)/login/page.tsx`:

```tsx
"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const setAuthenticated = useAppStore((s) => s.setAuthenticated);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      const name = email.split("@")[0] || "Pizza Lover";
      setAuthenticated(name, email || "user@example.com");
      router.push("/gallery");
    },
    [email, setAuthenticated, router]
  );

  return (
    <div className="flex min-h-dvh flex-col justify-center px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Welcome Back</h1>
          <p className="mt-2 text-text-secondary">Log in to continue your pizza journey</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-primary">Email</label>
            <input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-surface px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none"
            />
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-text-primary">Password</label>
              <button type="button" className="text-xs font-medium text-accent-green">
                Forgot Password?
              </button>
            </div>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-surface px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white active:bg-accent-green-dark"
          >
            Log In
          </button>
        </form>

        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-border-subtle" />
          <span className="text-xs text-text-tertiary">or</span>
          <div className="h-px flex-1 bg-border-subtle" />
        </div>

        <div className="space-y-3">
          <button
            onClick={() => handleSubmit()}
            className="flex w-full items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-surface py-3.5 text-sm font-medium text-text-primary"
          >
            <span className="text-lg">G</span> Continue with Google
          </button>
          <button
            onClick={() => handleSubmit()}
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-text-primary py-3.5 text-sm font-medium text-white"
          >
            <span className="text-lg"></span> Continue with Apple
          </button>
        </div>

        <p className="text-center text-sm text-text-secondary">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-accent-green">
            Sign Up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
```

**Step 3: Verify — run dev, test /signup and /login**

Run: `npm run dev`
Expected: Both pages render with styled forms. Submitting navigates correctly.

**Step 4: Commit**

```bash
git add app/\(auth\)/signup/page.tsx app/\(auth\)/login/page.tsx
git commit -m "feat: add sign up and login pages"
```

---

## Task 9: Onboarding Flow

**Files:**
- Create: `app/(onboarding)/onboarding/[step]/page.tsx`

**Step 1: Build onboarding step page**

Create `app/(onboarding)/onboarding/[step]/page.tsx`:

```tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { pizzas } from "@/lib/pizzas";
import type { Difficulty } from "@/lib/types";
import Image from "next/image";

const skills: { value: Difficulty; emoji: string; label: string; desc: string }[] = [
  { value: "novice", emoji: "🌱", label: "Novice", desc: "Just starting out with pizza making" },
  { value: "intermediate", emoji: "🍕", label: "Intermediate", desc: "Comfortable with basic doughs" },
  { value: "pro", emoji: "🔥", label: "Pro", desc: "Ready for advanced techniques" },
];

export default function OnboardingStepPage() {
  const params = useParams();
  const router = useRouter();
  const step = Number(params.step);
  const { skillLevel, setSkillLevel, completeOnboarding, skipOnboarding } =
    useAppStore();

  const handleNext = () => {
    if (step < 3) {
      router.push(`/onboarding/${step + 1}`);
    } else {
      completeOnboarding(skillLevel);
      router.push("/gallery");
    }
  };

  const handleSkip = () => {
    skipOnboarding();
    router.push("/gallery");
  };

  const recommended = pizzas
    .filter((p) => !p.isPremium && p.difficulty === skillLevel)
    .slice(0, 3);

  return (
    <div className="flex min-h-dvh flex-col px-8 py-12">
      <div className="flex justify-end">
        <button onClick={handleSkip} className="text-sm text-text-tertiary">
          Skip
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-8"
          >
            {step === 1 && (
              <>
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-accent-green-light">
                  <span className="text-5xl">🍕</span>
                </div>
                <div className="text-center space-y-3">
                  <h1 className="text-2xl font-bold text-text-primary">
                    Welcome to Just Dough It
                  </h1>
                  <p className="text-text-secondary leading-relaxed">
                    Your personal pizza companion. Discover recipes, calculate
                    perfect dough, and plan your pizza-making journey.
                  </p>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="text-center space-y-3">
                  <h1 className="text-2xl font-bold text-text-primary">
                    What&apos;s your skill level?
                  </h1>
                  <p className="text-text-secondary">
                    We&apos;ll personalize your experience
                  </p>
                </div>
                <div className="space-y-3">
                  {skills.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => setSkillLevel(s.value)}
                      className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition-colors ${
                        skillLevel === s.value
                          ? "border-accent-green bg-accent-green-light/30"
                          : "border-border-subtle bg-surface"
                      }`}
                    >
                      <span className="text-3xl">{s.emoji}</span>
                      <div>
                        <p className="font-semibold text-text-primary">{s.label}</p>
                        <p className="text-sm text-text-secondary">{s.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="text-center space-y-3">
                  <h1 className="text-2xl font-bold text-text-primary">
                    Your Personalized Picks
                  </h1>
                  <p className="text-text-secondary">
                    Based on your skill level, here are some great starting points
                  </p>
                </div>
                <div className="space-y-3">
                  {recommended.map((pizza) => (
                    <div
                      key={pizza.id}
                      className="flex items-center gap-4 rounded-2xl bg-surface p-3"
                    >
                      <div className="relative h-16 w-16 overflow-hidden rounded-xl">
                        <Image
                          src={pizza.image}
                          alt={pizza.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>
                      <div>
                        <p className="font-semibold text-text-primary text-sm">{pizza.name}</p>
                        <p className="text-xs text-text-tertiary capitalize">{pizza.difficulty}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="space-y-4 pt-8">
        <button
          onClick={handleNext}
          className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white active:bg-accent-green-dark"
        >
          {step === 3 ? "Get Started" : "Next"}
        </button>
        <div className="flex justify-center gap-2">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`h-2 w-2 rounded-full ${
                i === step ? "bg-accent-green" : "bg-border-subtle"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
```

**Step 2: Verify — complete onboarding flow**

Run: `npm run dev`
Expected: Navigate /onboarding/1 → 2 → 3 → /gallery. Skill selection works. Skip goes to /gallery.

**Step 3: Commit**

```bash
git add "app/(onboarding)/onboarding/[step]/page.tsx"
git commit -m "feat: add 3-step onboarding flow"
```

---

## Task 10: Gallery Page

**Files:**
- Create: `app/(app)/gallery/page.tsx`

**Step 1: Build gallery page with search and filter**

Create `app/(app)/gallery/page.tsx`:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { filterPizzas } from "@/lib/pizzas";
import { PizzaCard } from "@/components/PizzaCard";
import { FilterPills } from "@/components/FilterPills";

export default function GalleryPage() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");

  const results = filterPizzas(search, difficulty);
  const isSearching = search.length > 0;

  return (
    <div className="min-h-dvh">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-14 pb-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-green">
            <svg width="16" height="16" viewBox="0 0 40 40" fill="none">
              <path d="M20 4 L36 36 L4 36 Z" fill="white" opacity="0.9" />
            </svg>
          </div>
          <span className="text-lg font-bold italic text-text-primary">Just Dough It</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/favorites" className="text-text-secondary">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
          </Link>
          <Link href="/settings" className="text-text-secondary">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
          </Link>
        </div>
      </div>

      <div className="px-6 space-y-4 pb-4">
        {/* Title */}
        <h1 className="text-2xl font-bold text-text-primary">
          {isSearching ? "Search results" : "Discover Pizzas"}
        </h1>
        {isSearching && (
          <p className="text-sm text-text-secondary -mt-2">
            Showing results for &quot;{search}&quot;
          </p>
        )}

        {/* Search */}
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          <input
            type="text"
            placeholder="Search pizzas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-border-subtle bg-surface py-3 pl-11 pr-4 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none"
          />
        </div>

        {/* Filters */}
        <FilterPills active={difficulty} onChange={setDifficulty} />
      </div>

      {/* Results */}
      <div className="px-6 pb-6">
        {results.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {results.map((pizza, i) => (
              <motion.div
                key={pizza.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <PizzaCard pizza={pizza} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#9C9B99" strokeWidth="2"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /><path d="M8 8l6 6M14 8l-6 6" /></svg>
            </div>
            <h2 className="text-lg font-bold text-text-primary">No pizzas found</h2>
            <p className="text-sm text-text-secondary text-center">
              Try searching for something else,{"\n"}or browse our full gallery
            </p>
            <button
              onClick={() => { setSearch(""); setDifficulty("all"); }}
              className="rounded-full border border-border-subtle bg-surface px-6 py-2.5 text-sm font-medium text-text-primary"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
```

**Step 2: Verify — run dev, navigate to /gallery**

Expected: Gallery renders with 8 pizza cards, search filters live, difficulty pills work, empty state shows.

**Step 3: Commit**

```bash
git add app/\(app\)/gallery/page.tsx
git commit -m "feat: add gallery page with search and filter"
```

---

## Task 11: Pizza Detail Page

**Files:**
- Create: `app/(app)/pizza/[id]/page.tsx`

**Step 1: Build pizza detail page**

Create `app/(app)/pizza/[id]/page.tsx`:

```tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { getPizzaById } from "@/lib/pizzas";
import { useAppStore } from "@/lib/store";
import { Toast } from "@/components/Toast";
import { useState, useCallback } from "react";

export default function PizzaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const pizza = getPizzaById(params.id as string);
  const { favorites, toggleFavorite, isPremium, setCalculatorPizzaId } = useAppStore();
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const isFav = pizza ? favorites.includes(pizza.id) : false;

  const handleFavorite = useCallback(() => {
    if (!pizza) return;
    toggleFavorite(pizza.id);
    setToastMsg(isFav ? "Removed from Favorites" : "Added to Favorites");
    setToastVisible(true);
  }, [pizza, isFav, toggleFavorite]);

  const handleMakePizza = useCallback(() => {
    if (!pizza) return;
    setCalculatorPizzaId(pizza.id);
    router.push(`/calculator?pizza=${pizza.id}`);
  }, [pizza, setCalculatorPizzaId, router]);

  if (!pizza) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <p className="text-text-secondary">Pizza not found</p>
      </div>
    );
  }

  const isLocked = pizza.isPremium && !isPremium;

  if (isLocked) {
    return (
      <div className="min-h-dvh">
        <div className="flex items-center gap-3 px-6 pt-14 pb-4">
          <button onClick={() => router.back()} className="text-text-primary">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <h1 className="text-lg font-semibold">{pizza.name}</h1>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image src={pizza.image} alt={pizza.name} fill className="object-cover" sizes="100vw" />
        </div>
        <div className="flex flex-col items-center px-8 py-10 space-y-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6D6C6A" strokeWidth="2"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
          </div>
          <h2 className="text-xl font-bold text-text-primary">Premium Recipe</h2>
          <p className="text-sm text-text-secondary text-center">
            This recipe is part of our premium collection.{"\n"}Unlock it to see ingredients and techniques.
          </p>
          <button
            onClick={() => router.push(`/paywall?pizza=${pizza.id}`)}
            className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white"
          >
            Unlock Premium — $3.99
          </button>
          <button className="text-sm text-text-tertiary">Restore Purchase</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 pt-14 pb-4">
        <button onClick={() => router.back()} className="text-text-primary">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <h1 className="text-lg font-semibold">{pizza.name}</h1>
      </div>

      {/* Hero Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image src={pizza.image} alt={pizza.name} fill className="object-cover" sizes="100vw" />
      </div>

      {/* Content */}
      <div className="px-6 pt-6 space-y-6">
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-text-primary">{pizza.name}</h2>
            <p className="text-sm text-text-secondary leading-relaxed">{pizza.description}</p>
          </div>
          <motion.button
            whileTap={{ scale: 1.3 }}
            onClick={handleFavorite}
            className="mt-1 flex-shrink-0 p-1"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill={isFav ? "#E53935" : "none"} stroke={isFav ? "#E53935" : "#6D6C6A"} strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </motion.button>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {pizza.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent-green-light px-3 py-1 text-xs font-medium text-accent-green"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Ingredients */}
        <div className="space-y-3">
          <h3 className="text-base font-semibold text-text-primary">The Vision:</h3>
          <ul className="space-y-2">
            {pizza.ingredients.map((ing) => (
              <li key={ing} className="flex items-center gap-2 text-sm text-text-secondary">
                <span className="text-accent-green">•</span> {ing}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* CTA */}
      <div className="fixed bottom-20 left-0 right-0 px-6 pb-4 pt-2 bg-gradient-to-t from-primary via-primary">
        <button
          onClick={handleMakePizza}
          className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white active:bg-accent-green-dark"
        >
          Make This Pizza →
        </button>
      </div>

      <Toast
        message={toastMsg}
        visible={toastVisible}
        onDismiss={() => setToastVisible(false)}
        icon={isFav ? "❤️" : "💔"}
      />
    </div>
  );
}
```

**Step 2: Verify — navigate from gallery to detail**

Expected: Detail shows hero image, description, ingredients, heart toggle with toast, CTA button. Locked pizzas show paywall overlay.

**Step 3: Commit**

```bash
git add "app/(app)/pizza/[id]/page.tsx"
git commit -m "feat: add pizza detail page with favorite toggle and locked state"
```

---

## Task 12: Calculator Page (Rebuilt)

**Files:**
- Create: `app/(app)/calculator/page.tsx`

**Step 1: Build calculator page with new design**

Create `app/(app)/calculator/page.tsx`. This preserves the existing `calculateRecipe()` math from `lib/calculations.ts` and wraps it in the new UI with context banner, advanced options, and styled results card.

The full implementation should:
- Read `?pizza=` query param for context banner (show pizza name from `getPizzaById`)
- Number stepper for pizza count (uses `setNumberOfBalls`)
- Size selector pills: 10", 12" (default), 14", 16" (maps to ballSizeGrams: 200, 250, 300, 350)
- Date/time picker (visual only)
- Advanced Options collapsible: hydration slider, salt slider, fermentation type toggle
- Results card showing calculated flour/water/salt/yeast from `calculateRecipe()`
- "Save Recipe" button with toast
- "Plan My Time →" CTA linking to /planner

**Step 2: Verify**

Navigate to /calculator standalone and from pizza detail with context. Verify calculations display correctly.

**Step 3: Commit**

```bash
git add app/\(app\)/calculator/page.tsx
git commit -m "feat: rebuild calculator page with new design and advanced options"
```

---

## Task 13: Planner Page

**Files:**
- Create: `app/(app)/planner/page.tsx`

**Step 1: Build planner page**

Create `app/(app)/planner/page.tsx`. Shows:
- Header with back button
- Progress bar and "Step X of 7" indicator
- List of steps: completed (green check), active (green highlight + description), upcoming (gray)
- "Next Step" button to advance
- When all 7 steps complete: celebration screen with "Your pizza is ready!", recipe summary, "Share Recipe" and "Back to Gallery" buttons
- Uses `useAppStore` planner state (`startPlan`, `advanceStep`, `completePlan`)
- Auto-starts plan if `activePlan` is null on mount

**Step 2: Verify**

Navigate from calculator to planner. Step through all 7 steps. Verify completion screen.

**Step 3: Commit**

```bash
git add app/\(app\)/planner/page.tsx
git commit -m "feat: add planner page with step progression and completion"
```

---

## Task 14: Favorites Page

**Files:**
- Create: `app/(app)/favorites/page.tsx`

**Step 1: Build favorites page**

Create `app/(app)/favorites/page.tsx`. Shows:
- Header: heart icon + "Favorites" title + count badge
- If favorites exist: list of pizza cards (horizontal layout — image left, text right, heart icon right)
- If empty: centered heart icon in circle, "No favorites yet" title, description, "Browse Gallery" green CTA
- Tab bar highlights Favorites tab

**Step 2: Verify**

Toggle some favorites in gallery, navigate to favorites tab. Verify cards show and empty state works.

**Step 3: Commit**

```bash
git add app/\(app\)/favorites/page.tsx
git commit -m "feat: add favorites page with empty state"
```

---

## Task 15: Settings Page

**Files:**
- Create: `app/(app)/settings/page.tsx`

**Step 1: Build settings page**

Create `app/(app)/settings/page.tsx`. Shows:
- Back arrow + "Settings" header
- Profile card: initials avatar circle (green bg), user name, email, "Premium" badge if purchased
- Preferences section: measurement units toggle (Grams/Ounces), notifications toggle switch, skill level selector
- Account section: "Restore Purchases" row with chevron, "Privacy Policy" row with chevron
- Red bordered "Log Out" button (calls `logout()`, navigates to /login)
- "Just Dough It v1.0.0" footer text

**Step 2: Verify**

Navigate from gallery gear icon to settings. Toggle preferences. Log out redirects to login.

**Step 3: Commit**

```bash
git add app/\(app\)/settings/page.tsx
git commit -m "feat: add settings page with preferences and logout"
```

---

## Task 16: Paywall & Purchase Success

**Files:**
- Create: `app/(app)/paywall/page.tsx`
- Create: `app/(app)/purchase-success/page.tsx`

**Step 1: Build paywall page**

Create `app/(app)/paywall/page.tsx`. Shows:
- Close/back button
- Premium lock icon in green circle
- "Unlock Premium" heading
- Feature list: "All 8+ recipes", "Advanced calculator tools", "Custom meal plans", "Priority support" (each with green checkmark)
- Price text: "$3.99 one-time purchase"
- Green "Unlock Premium — $3.99" CTA (calls `purchasePremium()`, navigates to /purchase-success)
- "Restore Purchase" text button

**Step 2: Build purchase success page**

Create `app/(app)/purchase-success/page.tsx`. Shows:
- Confetti emoji 🎉
- "Welcome to Premium!" heading (32px bold)
- Subtitle: "You've unlocked all recipes, advanced tools & more."
- Three feature badges in a row: "All Recipes" 🍕, "Adv. Tools" ⚙️, "Meal Plans" 📊
- Green "Start Exploring" CTA → /gallery
- Footer: "You can manage your subscription in Settings"

**Step 3: Verify**

Navigate from locked pizza → paywall → purchase → success → gallery. Verify locked pizzas are now unlocked.

**Step 4: Commit**

```bash
git add app/\(app\)/paywall/page.tsx app/\(app\)/purchase-success/page.tsx
git commit -m "feat: add paywall and purchase success pages"
```

---

## Task 17: Next.js Config & Image Domains

**Files:**
- Modify: `next.config.mjs`

**Step 1: Add Unsplash image domain**

Update `next.config.mjs`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
```

**Step 2: Commit**

```bash
git add next.config.mjs
git commit -m "feat: add Unsplash image domain to next config"
```

---

## Task 18: End-to-End Verification

**Step 1: Run full build**

Run: `npm run build`
Expected: Build completes without errors.

**Step 2: Run existing tests**

Run: `npm run test`
Expected: All calculator tests pass.

**Step 3: Manual flow testing**

Run: `npm run dev`

Walk through each flow:
1. **First-time user:** / → splash → signup → onboarding 1→2→3 → gallery
2. **Returning user:** / → splash → login → gallery
3. **Browse:** Gallery → search → filter → pizza detail → favorite toggle
4. **Make pizza:** Detail → calculator (with context) → results → planner → complete
5. **Direct calculator:** Tab bar → calculator (standalone) → advanced options
6. **Favorites:** Tab bar → favorites (empty → add some → with items)
7. **Premium:** Locked card → paywall → purchase → success → gallery (unlocked)
8. **Settings:** Gallery gear → settings → toggle prefs → logout → login

**Step 4: Fix any issues found**

**Step 5: Final commit**

```bash
git add -A
git commit -m "fix: address issues found in end-to-end testing"
```

---

## Summary

| Task | Description | New Files | Modified Files |
|------|-------------|-----------|----------------|
| 1 | Design tokens & font | — | 3 |
| 2 | Types & mock data | 3 | — |
| 3 | Extend Zustand store | — | 1 |
| 4 | Toast & TabBar | 2 | — |
| 5 | PizzaCard & FilterPills | 2 | — |
| 6 | Clean up & route groups | 3 layouts | delete 7 old files |
| 7 | Splash screen | 1 | — |
| 8 | Sign Up & Login | 2 | — |
| 9 | Onboarding flow | 1 | — |
| 10 | Gallery page | 1 | — |
| 11 | Pizza detail | 1 | — |
| 12 | Calculator (rebuilt) | 1 | — |
| 13 | Planner page | 1 | — |
| 14 | Favorites page | 1 | — |
| 15 | Settings page | 1 | — |
| 16 | Paywall & purchase success | 2 | — |
| 17 | Next config (images) | — | 1 |
| 18 | E2E verification | — | — |

**Total: 18 tasks, ~22 new files, ~4 modified files, ~7 deleted files**
