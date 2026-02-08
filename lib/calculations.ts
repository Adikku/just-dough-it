/**
 * Pizza dough calculator – baker's percentage engine.
 *
 * Formula & scaling (metric only for v1):
 * - Total dough weight = numberOfBalls × ballSizeGrams
 * - Flour = 100%; water, salt, yeast are % of flour weight.
 * - flour = totalDough / (1 + hydration/100 + saltPct/100 + yeastPct/100)
 * - water = flour × hydration/100, salt = flour × saltPct/100, yeast = flour × yeastPct/100
 *
 * Yeast type conversion (by weight, relative to fresh):
 * - Fresh : Dry : Instant ≈ 1 : 0.5 : 0.33
 * We store a base yeast % (as if fresh); effective % is adjusted by type.
 */

export type YeastType = "fresh" | "dry" | "instant";

/** Multipliers for yeast % when using different types (base % is for fresh). */
export const YEAST_TYPE_MULTIPLIERS: Record<YeastType, number> = {
  fresh: 1,
  dry: 0.5,
  instant: 0.33,
};

export interface DoughInputs {
  numberOfBalls: number;
  ballSizeGrams: number;
  hydrationPercent: number;
  saltPercent: number;
  yeastPercent: number;
  yeastType: YeastType;
}

export interface Recipe {
  flourGrams: number;
  waterGrams: number;
  saltGrams: number;
  yeastGrams: number;
  totalDoughGrams: number;
}

/**
 * Compute effective yeast % from base (fresh) percentage and yeast type.
 */
export function getEffectiveYeastPercent(
  baseYeastPercent: number,
  yeastType: YeastType
): number {
  return baseYeastPercent * YEAST_TYPE_MULTIPLIERS[yeastType];
}

/**
 * Compute recipe in grams from inputs.
 * Returns null if inputs are invalid (0 balls, 0 ball size, or would cause division by zero).
 */
export function calculateRecipe(inputs: DoughInputs): Recipe | null {
  const {
    numberOfBalls,
    ballSizeGrams,
    hydrationPercent,
    saltPercent,
    yeastPercent,
    yeastType,
  } = inputs;

  if (numberOfBalls <= 0 || ballSizeGrams <= 0) {
    return null;
  }

  const totalDoughGrams = numberOfBalls * ballSizeGrams;
  const effectiveYeastPercent = getEffectiveYeastPercent(yeastPercent, yeastType);

  const denominator =
    1 +
    hydrationPercent / 100 +
    saltPercent / 100 +
    effectiveYeastPercent / 100;

  if (denominator <= 0) {
    return null;
  }

  const flourGrams = totalDoughGrams / denominator;
  const waterGrams = (flourGrams * hydrationPercent) / 100;
  const saltGrams = (flourGrams * saltPercent) / 100;
  const yeastGrams = (flourGrams * effectiveYeastPercent) / 100;

  return {
    flourGrams,
    waterGrams,
    saltGrams,
    yeastGrams,
    totalDoughGrams,
  };
}

/**
 * Check if current inputs produce a valid recipe (for disabling "View Recipe" etc.).
 */
export function isValidRecipe(inputs: DoughInputs): boolean {
  return calculateRecipe(inputs) !== null;
}
