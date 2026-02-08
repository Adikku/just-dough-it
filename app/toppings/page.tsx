"use client";

import { BottomNav } from "@/components/BottomNav";

const TOPPING_COMBOS: { emoji: string; name: string }[] = [
  { emoji: "🍅", name: "Margherita" },
  { emoji: "🍄", name: "Mushroom" },
  { emoji: "🫒", name: "Olive & basil" },
  { emoji: "🌶️", name: "Pepperoni" },
  { emoji: "🥬", name: "Veggie" },
  { emoji: "🧀", name: "Four cheese" },
  { emoji: "🍖", name: "Prosciutto & arugula" },
  { emoji: "🫑", name: "Peppers & onion" },
  { emoji: "🍍", name: "Hawaiian" },
  { emoji: "🥓", name: "Bacon & egg" },
  { emoji: "🦐", name: "Shrimp & garlic" },
  { emoji: "🌿", name: "Pesto" },
];

export default function ToppingsPage() {
  return (
    <>
      <main className="pb-24 px-4 pt-6">
        <h1 className="text-2xl font-semibold mb-2">Toppings</h1>
        <p className="text-[var(--muted)] text-sm mb-6">
          Ideas for your next pizza.
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3" role="list">
          {TOPPING_COMBOS.map(({ emoji, name }) => (
            <li key={name}>
              <article className="min-h-touch flex items-center gap-3 p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] touch-manipulation">
                <span className="text-2xl" aria-hidden>
                  {emoji}
                </span>
                <span className="font-medium text-[var(--foreground)]">
                  {name}
                </span>
              </article>
            </li>
          ))}
        </ul>
      </main>
      <BottomNav />
    </>
  );
}
