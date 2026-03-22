"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { plannerSteps } from "@/lib/planner";
import { getPizzaById } from "@/lib/pizzas";

export default function PlannerPage() {
  const router = useRouter();
  const { activePlan, startPlan, advanceStep, completePlan, clearPlan, calculatorPizzaId } =
    useAppStore();

  useEffect(() => {
    if (!activePlan) {
      startPlan(calculatorPizzaId);
    }
  }, [activePlan, startPlan, calculatorPizzaId]);

  const currentStep = activePlan?.currentStep ?? 0;
  const isCompleted = activePlan?.completed ?? false;
  const pizza = activePlan?.pizzaId ? getPizzaById(activePlan.pizzaId) : null;

  const handleNext = () => {
    if (currentStep >= plannerSteps.length - 1) {
      completePlan();
    } else {
      advanceStep();
    }
  };

  const handleStartOver = () => {
    clearPlan();
    router.push("/gallery");
  };

  // Completion screen
  if (isCompleted) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center px-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center gap-6 text-center"
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-accent-green-light">
            <span className="text-5xl">🎉</span>
          </div>
          <h1 className="text-2xl font-bold text-text-primary">Your pizza is ready!</h1>
          <p className="text-text-secondary leading-relaxed">
            {pizza
              ? `Your ${pizza.name} should be absolutely delicious. Enjoy!`
              : "Your homemade pizza should be absolutely delicious. Enjoy!"}
          </p>

          <div className="w-full space-y-3 pt-4">
            <button
              onClick={() => {
                clearPlan();
                router.push("/gallery");
              }}
              className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white"
            >
              Back to Gallery
            </button>
            <button
              onClick={handleStartOver}
              className="w-full rounded-2xl border border-border-subtle bg-surface py-4 text-base font-semibold text-text-primary"
            >
              Make Another Pizza
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const progress = ((currentStep) / plannerSteps.length) * 100;

  return (
    <div className="min-h-dvh pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 pt-14 pb-2">
        <button onClick={() => router.back()} className="text-text-primary">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold">Pizza Planner</h1>
      </div>

      {/* Progress */}
      <div className="px-6 py-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-text-secondary">
            Step {currentStep + 1} of {plannerSteps.length}
          </span>
          <span className="font-medium text-accent-green">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-muted">
          <motion.div
            className="h-full rounded-full bg-accent-green"
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", damping: 20 }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="px-6 space-y-3">
        {plannerSteps.map((step, index) => {
          const isActive = index === currentStep;
          const isDone = index < currentStep;

          return (
            <motion.div
              key={step.id}
              layout
              className={`rounded-2xl border p-4 transition-colors ${
                isActive
                  ? "border-accent-green bg-accent-green-light/30"
                  : isDone
                  ? "border-green-border bg-green-light"
                  : "border-border-subtle bg-surface"
              }`}
            >
              <div className="flex items-start gap-3">
                {/* Step indicator */}
                <div
                  className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                    isDone
                      ? "bg-accent-green text-white"
                      : isActive
                      ? "bg-accent-green text-white"
                      : "bg-muted text-text-tertiary"
                  }`}
                >
                  {isDone ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : (
                    step.id
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3
                      className={`font-semibold ${
                        isDone
                          ? "text-accent-green"
                          : isActive
                          ? "text-text-primary"
                          : "text-text-tertiary"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <span className="text-xs text-text-tertiary">{step.duration}</span>
                  </div>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="mt-1 text-sm text-text-secondary leading-relaxed"
                    >
                      {step.description}
                    </motion.p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Next step CTA */}
      <div className="fixed bottom-20 left-0 right-0 px-6 pb-4 pt-2 bg-gradient-to-t from-primary via-primary">
        <button
          onClick={handleNext}
          className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white active:bg-accent-green-dark"
        >
          {currentStep >= plannerSteps.length - 1 ? "Complete!" : "Next Step →"}
        </button>
      </div>
    </div>
  );
}
