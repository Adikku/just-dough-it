"use client";

import { useDoughStore } from "@/lib/store";
import { SliderRow, NumberInputRow, YeastTypeRow } from "./PropertyInput";
import { RecipeView } from "./RecipeView";
import { isValidRecipe } from "@/lib/calculations";

export function DoughProperties() {
  const {
    numberOfBalls,
    ballSizeGrams,
    hydrationPercent,
    saltPercent,
    yeastPercent,
    yeastType,
    setNumberOfBalls,
    setBallSizeGrams,
    setHydrationPercent,
    setSaltPercent,
    setYeastPercent,
    setYeastType,
  } = useDoughStore();

  const inputs = {
    numberOfBalls,
    ballSizeGrams,
    hydrationPercent,
    saltPercent,
    yeastPercent,
    yeastType,
  };
  const valid = isValidRecipe(inputs);

  return (
    <div className="space-y-6">
      <section className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-4">
        <h2 className="text-sm font-semibold text-[var(--muted)] uppercase tracking-wide">
          Quantity
        </h2>
        <NumberInputRow
          id="balls"
          label="Number of balls"
          value={numberOfBalls}
          min={1}
          max={20}
          onChange={setNumberOfBalls}
          ariaLabel="Number of dough balls, 1 to 20"
        />
        <NumberInputRow
          id="ball-size"
          label="Ball size"
          value={ballSizeGrams}
          min={100}
          max={500}
          onChange={setBallSizeGrams}
          unit="g"
          ariaLabel="Weight per ball in grams, 100 to 500"
        />
      </section>

      <section className="p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] space-y-4">
        <h2 className="text-sm font-semibold text-[var(--muted)] uppercase tracking-wide">
          Baker&apos;s %
        </h2>
        <SliderRow
          id="hydration"
          label="Hydration"
          value={hydrationPercent}
          min={55}
          max={85}
          step={0.5}
          unit="%"
          onChange={setHydrationPercent}
          propertyDetails="hydration"
          ariaLabel="Hydration percentage, 55 to 85"
        />
        <SliderRow
          id="salt"
          label="Salt"
          value={saltPercent}
          min={1}
          max={3.5}
          step={0.1}
          unit="%"
          onChange={setSaltPercent}
          propertyDetails="salt"
          ariaLabel="Salt percentage, 1 to 3.5"
        />
        <SliderRow
          id="yeast"
          label="Yeast (base)"
          value={yeastPercent}
          min={0.05}
          max={1}
          step={0.01}
          unit="%"
          onChange={setYeastPercent}
          propertyDetails="yeast"
          ariaLabel="Yeast percentage relative to flour, 0.05 to 1"
        />
        <YeastTypeRow value={yeastType} onChange={setYeastType} />
      </section>

      {!valid && (
        <p className="text-sm text-amber-600 dark:text-amber-400" role="alert">
          Enter at least 1 ball and a ball size between 100–500 g to view the recipe.
        </p>
      )}

      <div className="flex justify-center pt-2">
        <RecipeView />
      </div>
    </div>
  );
}
