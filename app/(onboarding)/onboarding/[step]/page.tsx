"use client";

import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { pizzas } from "@/lib/pizzas";
import type { Difficulty } from "@/lib/types";
import Image from "next/image";

const skills: { value: Difficulty; emoji: string; label: string; desc: string }[] = [
  { value: "novice", emoji: "🌱", label: "Novice", desc: "Just starting out with pizza making" },
  { value: "intermediate", emoji: "🍕", label: "Intermediate", desc: "Comfortable with basic doughs" },
  { value: "pro", emoji: "🔥", label: "Pro", desc: "Ready for advanced techniques" },
];

export default function OnboardingStepPage() {
  const params = useParams();
  const router = useRouter();
  const step = Number(params.step);
  const { skillLevel, setSkillLevel, completeOnboarding, skipOnboarding } = useAppStore();

  const handleNext = () => {
    if (step < 3) {
      router.push(`/onboarding/${step + 1}`);
    } else {
      completeOnboarding(skillLevel);
      router.push("/gallery");
    }
  };

  const handleSkip = () => {
    skipOnboarding();
    router.push("/gallery");
  };

  const recommended = pizzas.filter((p) => !p.isPremium && p.difficulty === skillLevel).slice(0, 3);
  // If not enough matches for that skill, fill with other free pizzas
  const fills = recommended.length < 3
    ? pizzas.filter((p) => !p.isPremium && !recommended.includes(p)).slice(0, 3 - recommended.length)
    : [];
  const picks = [...recommended, ...fills];

  return (
    <div className="flex min-h-dvh flex-col px-8 py-12">
      <div className="flex justify-end">
        <button onClick={handleSkip} className="text-sm text-text-tertiary">Skip</button>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} className="space-y-8">
            {step === 1 && (
              <>
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-accent-green-light">
                  <span className="text-5xl">🍕</span>
                </div>
                <div className="text-center space-y-3">
                  <h1 className="text-2xl font-bold text-text-primary">Welcome to Just Dough It</h1>
                  <p className="text-text-secondary leading-relaxed">Your personal pizza companion. Discover recipes, calculate perfect dough, and plan your pizza-making journey.</p>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="text-center space-y-3">
                  <h1 className="text-2xl font-bold text-text-primary">What&apos;s your skill level?</h1>
                  <p className="text-text-secondary">We&apos;ll personalize your experience</p>
                </div>
                <div className="space-y-3">
                  {skills.map((s) => (
                    <button key={s.value} onClick={() => setSkillLevel(s.value)}
                      className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition-colors ${
                        skillLevel === s.value ? "border-accent-green bg-accent-green-light/30" : "border-border-subtle bg-surface"
                      }`}>
                      <span className="text-3xl">{s.emoji}</span>
                      <div>
                        <p className="font-semibold text-text-primary">{s.label}</p>
                        <p className="text-sm text-text-secondary">{s.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="text-center space-y-3">
                  <h1 className="text-2xl font-bold text-text-primary">Your Personalized Picks</h1>
                  <p className="text-text-secondary">Based on your skill level, here are some great starting points</p>
                </div>
                <div className="space-y-3">
                  {picks.map((pizza) => (
                    <div key={pizza.id} className="flex items-center gap-4 rounded-2xl bg-surface p-3">
                      <div className="relative h-16 w-16 overflow-hidden rounded-xl">
                        <Image src={pizza.image} alt={pizza.name} fill className="object-cover" sizes="64px" />
                      </div>
                      <div>
                        <p className="font-semibold text-text-primary text-sm">{pizza.name}</p>
                        <p className="text-xs text-text-tertiary capitalize">{pizza.difficulty}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="space-y-4 pt-8">
        <button onClick={handleNext} className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white active:bg-accent-green-dark">
          {step === 3 ? "Get Started" : "Next"}
        </button>
        <div className="flex justify-center gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className={`h-2 w-2 rounded-full ${i === step ? "bg-accent-green" : "bg-border-subtle"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
