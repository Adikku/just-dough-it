# Just Dough It — Clickable Prototype Design

## Goal

Build a clickable prototype of the "Just Dough It" pizza recipe app for user testing. All 24 screens from the UX design implemented as a responsive mobile-first web app. Mock auth, localStorage persistence, real calculator math, generated pizza data.

## Stack

- Next.js 14 (App Router) — already set up
- Tailwind CSS 3.4 — already set up
- Zustand 4.5 — already set up, will extend
- Framer Motion 11 — already installed
- vaul 0.9 — already installed (drawer component)
- Google Fonts: Outfit

## Route Structure

```
app/
  layout.tsx                          → Root layout (Outfit font, globals, metadata)
  (auth)/
    page.tsx                          → Splash screen (auto-redirects after 2s)
    signup/page.tsx                   → Sign Up form
    login/page.tsx                    → Login form
  (onboarding)/
    onboarding/[step]/page.tsx        → Onboarding steps 1-3
  (app)/
    layout.tsx                        → Shared layout with BottomNav
    gallery/page.tsx                  → Pizza Gallery (search, filter, grid)
    pizza/[id]/page.tsx               → Pizza Detail (favorited, locked states)
    calculator/page.tsx               → Dough Calculator (standalone + advanced)
    planner/page.tsx                  → Planner timeline (active, completed)
    favorites/page.tsx                → Favorites list (with items, empty)
    settings/page.tsx                 → Settings & preferences
    paywall/page.tsx                  → Paywall / premium unlock
    purchase-success/page.tsx         → Purchase confirmation
  globals.css                         → Global styles, CSS variables
```

## Design Tokens

From the .pen file variables, mapped to Tailwind config:

| Token | Value | Tailwind Class |
|-------|-------|----------------|
| `$bg-primary` | `#F5F4F1` | `bg-primary` |
| `$bg-surface` | `#FFFFFF` | `bg-surface` |
| `$bg-muted` | `#EDECEA` | `bg-muted` |
| `$bg-elevated` | `#FAFAF8` | `bg-elevated` |
| `$accent-green` | `#3D8A5A` | `bg-accent-green`, `text-accent-green` |
| `$accent-green-light` | `#C8F0D8` | `bg-accent-green-light` |
| `$accent-green-dark` | `#4D9B6A` | `bg-accent-green-dark` |
| `$accent-warm` | `#D89575` | `bg-accent-warm` |
| `$text-primary` | `#1A1918` | `text-primary` |
| `$text-secondary` | `#6D6C6A` | `text-secondary` |
| `$text-tertiary` | `#9C9B99` | `text-tertiary` |
| `$border-subtle` | `#E5E4E1` | `border-subtle` |
| `$border-strong` | `#D1D0CD` | `border-strong` |
| `$blue-light` | `#E8F0FE` | `bg-blue-light` |
| `$blue-border` | `#B8D4F0` | `border-blue` |
| `$green-light` | `#E8F5E9` | `bg-green-light` |
| `$green-border` | `#A5D6A7` | `border-green` |

Font: `Outfit` (all text), loaded via `next/font/google`.

## State Management

Extend existing Zustand store (`lib/store.ts`):

```ts
interface AppState {
  // Auth (mock)
  isAuthenticated: boolean
  userName: string
  userEmail: string
  setAuthenticated: (name: string, email: string) => void
  logout: () => void

  // Onboarding
  hasCompletedOnboarding: boolean
  skillLevel: "novice" | "intermediate" | "pro"
  completeOnboarding: (skill: string) => void

  // Premium
  isPremium: boolean
  purchasePremium: () => void

  // Favorites
  favorites: string[]  // pizza IDs
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean

  // Settings
  measurementUnit: "grams" | "ounces"
  notificationsEnabled: boolean
  setMeasurementUnit: (unit: string) => void
  setNotificationsEnabled: (enabled: boolean) => void

  // Planner
  activePlan: PlannerState | null
  startPlan: (pizzaId: string) => void
  advanceStep: () => void
  completePlan: () => void

  // Existing calculator state (preserved as-is)
  numberOfBalls: number
  ballSizeGrams: number
  hydrationPercent: number
  saltPercent: number
  yeastPercent: number
  yeastType: YeastType
  // ... existing setters
}
```

All persisted to localStorage via Zustand persist middleware (already configured).

## Mock Data

`lib/pizzas.ts` — array of 8 pizza objects:

```ts
interface Pizza {
  id: string
  name: string
  description: string
  difficulty: "novice" | "intermediate" | "pro"
  tags: string[]
  ingredients: string[]
  isPremium: boolean
  image: string  // Unsplash URL
  prepTime: string
  cookTemp: string
}
```

Free pizzas (5): Margherita Classica, Pepperoni, BBQ Chicken, Garden Veggie, Hawaiian
Premium pizzas (3): Burrata & Prosciutto, Truffle Mushroom, Nduja & Honey

## Planner Data

`lib/planner.ts` — 7-step pizza making timeline:

```ts
interface PlannerStep {
  id: number
  title: string
  description: string
  duration: string
}
```

Steps: Weigh Ingredients → Mix Flour & Water → Autolyse Rest → Add Salt & Knead → Bulk Ferment → Ball & Cold Proof → Bake

## Screen Specifications

### 1. Splash Screen (`(auth)/page.tsx`)
- Centered pizza slice icon in green circle
- "Just Dough It" title (Outfit 32px bold)
- "Start with the end in mind" subtitle
- Auto-navigates to `/signup` after 2 seconds
- Tap anywhere to skip

### 2. Sign Up (`(auth)/signup/page.tsx`)
- "Create Account" heading
- Email + password inputs (styled, not functional validation)
- Green "Sign Up" CTA button
- "or" divider
- Google + Apple social buttons (mock — same action as Sign Up)
- "Already have an account? Log In" link → `/login`
- On submit: sets auth state, navigates to `/onboarding/1`

### 3. Login (`(auth)/login/page.tsx`)
- "Welcome Back" heading
- Email + password inputs
- "Forgot Password?" link (no-op or toast)
- Green "Log In" CTA
- Social login buttons
- "Don't have an account? Sign Up" link → `/signup`
- On submit: sets auth state, navigates to `/gallery`

### 4-6. Onboarding Steps (`(onboarding)/onboarding/[step]/page.tsx`)
- Step 1: Welcome illustration + "Welcome to Just Dough It" + description
- Step 2: Skill level picker (Novice/Intermediate/Pro cards)
- Step 3: "Your Personalized Picks" with 3 recommended pizza cards
- Progress dots at bottom
- "Skip" button → `/gallery`
- "Next"/"Get Started" CTA → next step or `/gallery`

### 7. Gallery (`(app)/gallery/page.tsx`)
- Header: logo, favorites heart, settings gear
- Title "Discover Pizzas" or "Search results" when searching
- Search input with magnifying glass icon
- Filter pills: All, Novice, Intermediate, Pro
- Pizza grid (2 columns on small screens)
- Each card: image, name, difficulty badge
- Premium cards: lock icon overlay
- Empty state when search yields no results
- Tab bar: Gallery (active), Calculator, Favorites

### 8. Pizza Detail (`(app)/pizza/[id]/page.tsx`)
- Back arrow + pizza name header
- Hero image
- Name, description, heart toggle
- Difficulty + tag badges
- "The Vision" ingredients list
- Green "Make This Pizza →" CTA → `/calculator?pizza=[id]`
- If premium + not purchased: locked overlay → `/paywall?pizza=[id]`
- Toast on favorite toggle

### 9. Calculator (`(app)/calculator/page.tsx`)
- Back arrow + "Dough Calculator" header
- Optional context banner (if navigated from pizza detail)
- Basic Settings card: pizza count (stepper), size selector, date/time
- Advanced Options toggle → hydration %, salt %, fermentation type
- Results card: flour, water, salt, yeast amounts
- "Save Recipe" button → toast confirmation
- "Plan My Time →" CTA → `/planner`
- Preserves existing `calculateRecipe()` math

### 10. Planner (`(app)/planner/page.tsx`)
- Back arrow + "Your Pizza Plan" header
- Progress indicator: "Step X of 7 — [name]" + progress bar
- Step list: completed (green check), active (green highlight), upcoming (gray)
- Active step shows remaining time
- "Next Step" button advances
- Completed state: "Your pizza is ready!" + confetti emoji + recipe summary + share/back CTAs

### 11. Favorites (`(app)/favorites/page.tsx`)
- "Favorites" header with heart icon + count badge
- List of favorited pizza cards (image, name, difficulty, heart)
- Tap card → `/pizza/[id]`
- Empty state: heart illustration, "No favorites yet", "Browse Gallery" CTA
- Tab bar with Favorites active

### 12. Settings (`(app)/settings/page.tsx`)
- Back arrow + "Settings" header
- Profile card: avatar circle (initials), name, email, premium badge
- Preferences section: measurement units, notifications toggle, skill level
- Account section: restore purchases, privacy policy (no-op)
- Red "Log Out" button → clears state, navigates to `/login`
- App version text

### 13. Paywall (`(app)/paywall/page.tsx`)
- Close/back button
- Premium badge icon
- "Unlock Premium" heading
- Feature list with checkmarks
- Price: "$3.99 one-time"
- Green "Unlock Premium — $3.99" CTA → sets premium, navigates to `/purchase-success`
- "Restore Purchase" link

### 14. Purchase Success (`(app)/purchase-success/page.tsx`)
- Confetti emoji
- "Welcome to Premium!" heading
- "You've unlocked all recipes, advanced tools & more."
- 3 feature badges: All Recipes, Adv. Tools, Meal Plans
- Green "Start Exploring" CTA → `/gallery`
- "You can manage your subscription in Settings" note

## Animations (Framer Motion)

- Page transitions: `x` slide (push/pop navigation feel)
- Toast: slide up from bottom + fade out after 3s
- Heart icon: `scale` bounce (1 → 1.3 → 1)
- Cards: `scale: 0.98` on press
- Planner steps: staggered `opacity` + `y` fade-in
- Progress bar: `width` spring animation
- Onboarding: horizontal slide between steps

## Navigation Flow

```
Splash → Sign Up → Onboarding 1 → 2 → 3 → Gallery
Splash → Login → Gallery
Gallery → Pizza Detail → Calculator → Planner → Completed
Gallery → Locked Pizza → Paywall → Success → Gallery
Gallery → Settings → Log Out → Login
Tab: Gallery | Calculator | Favorites
```

## Files to Create/Modify

### New files:
- `lib/pizzas.ts` — mock pizza data
- `lib/planner.ts` — planner step data
- `lib/types.ts` — shared TypeScript interfaces
- `components/Toast.tsx` — toast notification component
- `components/PizzaCard.tsx` — reusable pizza card
- `components/FilterPills.tsx` — difficulty filter bar
- `components/TabBar.tsx` — bottom tab navigation (replaces BottomNav)
- `components/StepItem.tsx` — planner step row
- All page files listed in route structure above

### Modified files:
- `tailwind.config.ts` — add design tokens
- `app/globals.css` — update CSS variables to match .pen design
- `app/layout.tsx` — add Outfit font, update metadata
- `lib/store.ts` — extend with new state slices

### Removed/replaced:
- `app/page.tsx` — replaced by `(auth)/page.tsx` splash
- `app/toppings/page.tsx` — replaced by gallery
- `components/BottomNav.tsx` — replaced by TabBar
- `components/BottomSheet.tsx` — may keep for recipe view drawer
- `components/DoughProperties.tsx` — rebuilt into calculator page
- `components/PropertyInput.tsx` — rebuilt with new styling
- `components/PropertyDetails.tsx` — rebuilt with new styling
- `components/RecipeView.tsx` — rebuilt into calculator page
