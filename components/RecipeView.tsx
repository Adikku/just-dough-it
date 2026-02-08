"use client";

import { useRef, useCallback } from "react";
import { Drawer } from "vaul";
import { useDoughStore } from "@/lib/store";
import { calculateRecipe, isValidRecipe } from "@/lib/calculations";

function formatGrams(value: number): string {
  return `${Math.round(value * 10) / 10} g`;
}

export function RecipeView() {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const {
    numberOfBalls,
    ballSizeGrams,
    hydrationPercent,
    saltPercent,
    yeastPercent,
    yeastType,
  } = useDoughStore();
  const inputs = {
    numberOfBalls,
    ballSizeGrams,
    hydrationPercent,
    saltPercent,
    yeastPercent,
    yeastType,
  };
  const recipe = calculateRecipe(inputs);
  const valid = isValidRecipe(inputs);

  const copyRecipe = useCallback(() => {
    if (!recipe) return;
    const text = [
      `Pizza dough (${numberOfBalls} ball${numberOfBalls !== 1 ? "s" : ""}, ${ballSizeGrams}g each)`,
      "",
      `Flour:  ${formatGrams(recipe.flourGrams)}`,
      `Water:  ${formatGrams(recipe.waterGrams)}`,
      `Salt:   ${formatGrams(recipe.saltGrams)}`,
      `Yeast:  ${formatGrams(recipe.yeastGrams)}`,
      "",
      `Total:  ${formatGrams(recipe.totalDoughGrams)}`,
    ].join("\n");
    void navigator.clipboard.writeText(text);
  }, [recipe, numberOfBalls, ballSizeGrams]);

  return (
    <Drawer.Root direction="bottom" dismissible modal>
      <Drawer.Trigger asChild>
        <button
          ref={triggerRef}
          type="button"
          disabled={!valid}
          className="min-h-touch min-w-touch inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-amber-500 text-amber-950 font-medium disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation"
          aria-label="View recipe in grams"
        >
          View Recipe
        </button>
      </Drawer.Trigger>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40" />
        <Drawer.Content
          className="bg-[var(--card)] flex flex-col max-h-[90dvh] fixed bottom-0 left-0 right-0 outline-none rounded-t-2xl"
          aria-labelledby="recipe-sheet-title"
        >
          <div className="p-4 flex justify-center">
            <Drawer.Handle className="w-10 h-1 rounded-full bg-[var(--border)]" />
          </div>
          <h2 id="recipe-sheet-title" className="text-lg font-semibold px-4 pb-2">
            Recipe (grams)
          </h2>
          <div className="px-4 pb-6 space-y-2">
            {recipe ? (
              <>
                <ul className="space-y-1 font-mono text-[var(--foreground)]">
                  <li>Flour: {formatGrams(recipe.flourGrams)}</li>
                  <li>Water: {formatGrams(recipe.waterGrams)}</li>
                  <li>Salt: {formatGrams(recipe.saltGrams)}</li>
                  <li>Yeast: {formatGrams(recipe.yeastGrams)}</li>
                </ul>
                <p className="text-sm text-[var(--muted)] pt-2">
                  Total dough: {formatGrams(recipe.totalDoughGrams)}
                </p>
                <button
                  type="button"
                  onClick={copyRecipe}
                  className="min-h-touch min-w-[44px] mt-4 px-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--background)] touch-manipulation"
                  aria-label="Copy recipe to clipboard"
                >
                  Copy recipe
                </button>
              </>
            ) : (
              <p className="text-[var(--muted)]">Invalid inputs.</p>
            )}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
