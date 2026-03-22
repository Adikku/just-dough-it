"use client";

import { Suspense, useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { calculateRecipe } from "@/lib/calculations";
import { getPizzaById } from "@/lib/pizzas";
import { Toast } from "@/components/Toast";

export default function CalculatorPageWrapper() {
  return (
    <Suspense>
      <CalculatorPage />
    </Suspense>
  );
}

const SIZE_OPTIONS = [
  { label: '10"', grams: 200 },
  { label: '12"', grams: 250 },
  { label: '14"', grams: 300 },
  { label: '16"', grams: 350 },
];

function CalculatorPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pizzaId = searchParams.get("pizza");
  const pizza = pizzaId ? getPizzaById(pizzaId) : null;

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
    setYeastType,
  } = useAppStore();

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  const recipe = useMemo(
    () =>
      calculateRecipe({
        numberOfBalls,
        ballSizeGrams,
        hydrationPercent,
        saltPercent,
        yeastPercent,
        yeastType,
      }),
    [numberOfBalls, ballSizeGrams, hydrationPercent, saltPercent, yeastPercent, yeastType]
  );

  const fmt = (n: number) => Math.round(n).toLocaleString();

  return (
    <div className="min-h-dvh pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 pt-14 pb-4">
        <button onClick={() => router.back()} className="text-text-primary">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold">Dough Calculator</h1>
      </div>

      {/* Pizza context banner */}
      {pizza && (
        <div className="mx-6 mb-4 flex items-center gap-3 rounded-2xl bg-accent-green-light/40 px-4 py-3">
          <span className="text-lg">🍕</span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-text-primary">
              Making {pizza.name}
            </p>
            <p className="text-xs text-text-secondary">{pizza.prepTime} prep</p>
          </div>
          <button
            onClick={() => router.push(`/pizza/${pizza.id}`)}
            className="text-xs font-medium text-accent-green"
          >
            View
          </button>
        </div>
      )}

      <div className="px-6 space-y-6">
        {/* Pizza count */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">How many pizzas?</label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setNumberOfBalls(numberOfBalls - 1)}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-surface text-lg font-bold text-text-primary active:bg-muted"
            >
              −
            </button>
            <span className="min-w-[3rem] text-center text-2xl font-bold text-text-primary">
              {numberOfBalls}
            </span>
            <button
              onClick={() => setNumberOfBalls(numberOfBalls + 1)}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-surface text-lg font-bold text-text-primary active:bg-muted"
            >
              +
            </button>
          </div>
        </div>

        {/* Size selector */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-text-primary">Pizza size</label>
          <div className="flex gap-2">
            {SIZE_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                onClick={() => setBallSizeGrams(opt.grams)}
                className={`flex-1 rounded-xl py-3 text-sm font-medium transition-colors ${
                  ballSizeGrams === opt.grams
                    ? "bg-accent-green text-white"
                    : "border border-border-subtle bg-surface text-text-secondary"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Advanced options toggle */}
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex w-full items-center justify-between rounded-2xl border border-border-subtle bg-surface px-4 py-3.5"
        >
          <span className="text-sm font-medium text-text-primary">Advanced Options</span>
          <motion.svg
            animate={{ rotate: showAdvanced ? 180 : 0 }}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#6D6C6A"
            strokeWidth="2"
          >
            <path d="m6 9 6 6 6-6" />
          </motion.svg>
        </button>

        {/* Advanced options */}
        <AnimatePresence>
          {showAdvanced && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden space-y-5"
            >
              {/* Hydration slider */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-text-primary">Hydration</label>
                  <span className="text-sm font-semibold text-accent-green">
                    {hydrationPercent.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="55"
                  max="85"
                  step="0.5"
                  value={hydrationPercent}
                  onChange={(e) => setHydrationPercent(Number(e.target.value))}
                  className="w-full accent-accent-green"
                />
                <div className="flex justify-between text-xs text-text-tertiary">
                  <span>55% (stiff)</span>
                  <span>85% (wet)</span>
                </div>
              </div>

              {/* Salt slider */}
              <div className="space-y-2">
                <div className="flex justify-between">
                  <label className="text-sm font-medium text-text-primary">Salt</label>
                  <span className="text-sm font-semibold text-accent-green">
                    {saltPercent.toFixed(1)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="3.5"
                  step="0.1"
                  value={saltPercent}
                  onChange={(e) => setSaltPercent(Number(e.target.value))}
                  className="w-full accent-accent-green"
                />
                <div className="flex justify-between text-xs text-text-tertiary">
                  <span>1%</span>
                  <span>3.5%</span>
                </div>
              </div>

              {/* Yeast type toggle */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-primary">Yeast type</label>
                <div className="flex gap-2">
                  {(["fresh", "dry", "instant"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setYeastType(type)}
                      className={`flex-1 rounded-xl py-3 text-sm font-medium capitalize transition-colors ${
                        yeastType === type
                          ? "bg-accent-green text-white"
                          : "border border-border-subtle bg-surface text-text-secondary"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results card */}
        {recipe && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl bg-surface p-5 shadow-sm space-y-4"
          >
            <h3 className="text-base font-semibold text-text-primary">Your Recipe</h3>
            <div className="grid grid-cols-2 gap-3">
              <ResultItem label="Flour" value={`${fmt(recipe.flourGrams)}g`} />
              <ResultItem label="Water" value={`${fmt(recipe.waterGrams)}g`} />
              <ResultItem label="Salt" value={`${fmt(recipe.saltGrams)}g`} />
              <ResultItem label="Yeast" value={`${recipe.yeastGrams.toFixed(1)}g`} />
            </div>
            <div className="flex items-center justify-between border-t border-border-subtle pt-3">
              <span className="text-sm text-text-secondary">Total dough</span>
              <span className="text-lg font-bold text-text-primary">
                {fmt(recipe.totalDoughGrams)}g
              </span>
            </div>
          </motion.div>
        )}

        {/* Action buttons */}
        <div className="space-y-3">
          <button
            onClick={() => {
              setToastVisible(true);
            }}
            className="w-full rounded-2xl border border-border-subtle bg-surface py-4 text-base font-semibold text-text-primary active:bg-muted"
          >
            Save Recipe
          </button>
          <button
            onClick={() => router.push("/planner")}
            className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white active:bg-accent-green-dark"
          >
            Plan My Time →
          </button>
        </div>
      </div>

      <Toast
        message="Recipe saved!"
        visible={toastVisible}
        onDismiss={() => setToastVisible(false)}
        icon="📋"
      />
    </div>
  );
}

function ResultItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-primary p-3">
      <p className="text-xs text-text-tertiary">{label}</p>
      <p className="text-lg font-bold text-text-primary">{value}</p>
    </div>
  );
}
