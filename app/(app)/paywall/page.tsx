"use client";

import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";

export default function PaywallPageWrapper() {
  return (
    <Suspense>
      <PaywallPage />
    </Suspense>
  );
}

const features = [
  "All 8+ premium recipes",
  "Advanced calculator tools",
  "Custom meal plans",
  "Priority support",
];

function PaywallPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const purchasePremium = useAppStore((s) => s.purchasePremium);
  const pizzaId = searchParams.get("pizza");

  const handlePurchase = () => {
    purchasePremium();
    router.push(
      pizzaId ? `/purchase-success?pizza=${pizzaId}` : "/purchase-success"
    );
  };

  return (
    <div className="flex min-h-dvh flex-col px-8 py-12">
      {/* Close button */}
      <div className="flex justify-end">
        <button onClick={() => router.back()} className="text-text-tertiary">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center space-y-8">
        {/* Lock icon */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex h-24 w-24 items-center justify-center rounded-full bg-accent-green-light"
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3D8A5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
        </motion.div>

        <div className="text-center space-y-3">
          <h1 className="text-2xl font-bold text-text-primary">Unlock Premium</h1>
          <p className="text-text-secondary leading-relaxed">
            Get access to all recipes, advanced tools, and more.
          </p>
        </div>

        {/* Feature list */}
        <div className="w-full space-y-3">
          {features.map((feature) => (
            <div key={feature} className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-green">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </div>
              <span className="text-sm font-medium text-text-primary">{feature}</span>
            </div>
          ))}
        </div>

        <p className="text-sm text-text-secondary">$3.99 one-time purchase</p>
      </div>

      {/* CTA */}
      <div className="space-y-3 pt-8">
        <button
          onClick={handlePurchase}
          className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white active:bg-accent-green-dark"
        >
          Unlock Premium — $3.99
        </button>
        <button className="w-full text-center text-sm text-text-tertiary py-2">
          Restore Purchase
        </button>
      </div>
    </div>
  );
}
