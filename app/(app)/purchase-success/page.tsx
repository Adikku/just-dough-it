"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function PurchaseSuccessPageWrapper() {
  return (
    <Suspense>
      <PurchaseSuccessPage />
    </Suspense>
  );
}

function PurchaseSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pizzaId = searchParams.get("pizza");

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="flex flex-col items-center gap-6 text-center"
      >
        <span className="text-6xl">🎉</span>

        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-text-primary">Welcome to Premium!</h1>
          <p className="text-text-secondary leading-relaxed">
            You&apos;ve unlocked all recipes, advanced tools &amp; more.
          </p>
        </div>

        {/* Feature badges */}
        <div className="flex gap-3">
          <FeatureBadge emoji="🍕" label="All Recipes" />
          <FeatureBadge emoji="⚙️" label="Adv. Tools" />
          <FeatureBadge emoji="📊" label="Meal Plans" />
        </div>

        <div className="w-full space-y-3 pt-4">
          <button
            onClick={() =>
              router.push(pizzaId ? `/pizza/${pizzaId}` : "/gallery")
            }
            className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white"
          >
            Start Exploring
          </button>
        </div>

        <p className="text-xs text-text-tertiary">
          You can manage your subscription in Settings
        </p>
      </motion.div>
    </div>
  );
}

function FeatureBadge({ emoji, label }: { emoji: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 rounded-2xl bg-surface px-4 py-3 shadow-sm">
      <span className="text-2xl">{emoji}</span>
      <span className="text-xs font-medium text-text-secondary">{label}</span>
    </div>
  );
}
