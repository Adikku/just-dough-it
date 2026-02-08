import { describe, it, expect } from "vitest";
import {
  calculateRecipe,
  isValidRecipe,
  getEffectiveYeastPercent,
  YEAST_TYPE_MULTIPLIERS,
  type DoughInputs,
} from "./calculations";

const baseInputs: DoughInputs = {
  numberOfBalls: 1,
  ballSizeGrams: 300,
  hydrationPercent: 68.6,
  saltPercent: 3.14,
  yeastPercent: 0.14,
  yeastType: "fresh",
};

describe("getEffectiveYeastPercent", () => {
  it("returns same value for fresh yeast", () => {
    expect(getEffectiveYeastPercent(0.14, "fresh")).toBe(0.14);
  });

  it("returns half for dry yeast", () => {
    expect(getEffectiveYeastPercent(0.14, "dry")).toBe(0.07);
  });

  it("returns ~0.33 for instant yeast", () => {
    expect(getEffectiveYeastPercent(0.14, "instant")).toBeCloseTo(0.0462, 4);
  });

  it("matches documented multipliers", () => {
    expect(YEAST_TYPE_MULTIPLIERS.fresh).toBe(1);
    expect(YEAST_TYPE_MULTIPLIERS.dry).toBe(0.5);
    expect(YEAST_TYPE_MULTIPLIERS.instant).toBe(0.33);
  });
});

describe("calculateRecipe", () => {
  it("returns null for 0 balls", () => {
    expect(calculateRecipe({ ...baseInputs, numberOfBalls: 0 })).toBeNull();
  });

  it("returns null for 0 ball size", () => {
    expect(calculateRecipe({ ...baseInputs, ballSizeGrams: 0 })).toBeNull();
  });

  it("returns null for negative balls", () => {
    expect(calculateRecipe({ ...baseInputs, numberOfBalls: -1 })).toBeNull();
  });

  it("computes total dough as balls × ball size", () => {
    const r = calculateRecipe({ ...baseInputs, numberOfBalls: 2, ballSizeGrams: 250 });
    expect(r).not.toBeNull();
    expect(r!.totalDoughGrams).toBe(500);
  });

  it("produces flour + water + salt + yeast ≈ total dough", () => {
    const r = calculateRecipe(baseInputs);
    expect(r).not.toBeNull();
    const sum =
      r!.flourGrams + r!.waterGrams + r!.saltGrams + r!.yeastGrams;
    expect(sum).toBeCloseTo(r!.totalDoughGrams, 5);
  });

  it("respects hydration as water/flour ratio", () => {
    const r = calculateRecipe(baseInputs);
    expect(r).not.toBeNull();
    const hydration = (r!.waterGrams / r!.flourGrams) * 100;
    expect(hydration).toBeCloseTo(baseInputs.hydrationPercent, 2);
  });

  it("respects salt % of flour", () => {
    const r = calculateRecipe(baseInputs);
    expect(r).not.toBeNull();
    const saltPct = (r!.saltGrams / r!.flourGrams) * 100;
    expect(saltPct).toBeCloseTo(baseInputs.saltPercent, 2);
  });

  it("uses effective yeast % for dry yeast (half of base)", () => {
    const r = calculateRecipe({ ...baseInputs, yeastType: "dry" });
    expect(r).not.toBeNull();
    const effectiveYeastPct = 0.14 * 0.5;
    const yeastPct = (r!.yeastGrams / r!.flourGrams) * 100;
    expect(yeastPct).toBeCloseTo(effectiveYeastPct, 2);
  });

  it("scales with number of balls", () => {
    const r1 = calculateRecipe({ ...baseInputs, numberOfBalls: 1 });
    const r2 = calculateRecipe({ ...baseInputs, numberOfBalls: 3 });
    expect(r1).not.toBeNull();
    expect(r2).not.toBeNull();
    expect(r2!.totalDoughGrams).toBe(r1!.totalDoughGrams * 3);
    expect(r2!.flourGrams).toBeCloseTo(r1!.flourGrams * 3, 5);
  });
});

describe("isValidRecipe", () => {
  it("returns false for 0 balls", () => {
    expect(isValidRecipe({ ...baseInputs, numberOfBalls: 0 })).toBe(false);
  });

  it("returns false for 0 ball size", () => {
    expect(isValidRecipe({ ...baseInputs, ballSizeGrams: 0 })).toBe(false);
  });

  it("returns true for valid base inputs", () => {
    expect(isValidRecipe(baseInputs)).toBe(true);
  });
});
