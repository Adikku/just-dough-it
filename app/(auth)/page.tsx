"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";

export default function SplashPage() {
  const router = useRouter();
  const isAuthenticated = useAppStore((s) => s.isAuthenticated);
  const hasCompletedOnboarding = useAppStore((s) => s.hasCompletedOnboarding);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        router.replace(hasCompletedOnboarding ? "/gallery" : "/onboarding/1");
      } else {
        router.replace("/signup");
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [isAuthenticated, hasCompletedOnboarding, router]);

  const handleTap = () => {
    if (isAuthenticated) {
      router.replace(hasCompletedOnboarding ? "/gallery" : "/onboarding/1");
    } else {
      router.replace("/signup");
    }
  };

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-8" onClick={handleTap}>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-green">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <path d="M20 4 L36 36 L4 36 Z" fill="white" opacity="0.9" />
            <circle cx="22" cy="20" r="3" fill="white" opacity="0.6" />
            <circle cx="16" cy="28" r="2" fill="white" opacity="0.6" />
          </svg>
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold text-text-primary">Just Dough It</h1>
          <p className="mt-2 text-text-secondary">Start with the end in mind</p>
        </div>
        <div className="flex gap-2">
          <div className="h-2 w-2 rounded-full bg-accent-green" />
          <div className="h-2 w-2 rounded-full bg-border-subtle" />
          <div className="h-2 w-2 rounded-full bg-border-subtle" />
        </div>
      </motion.div>
    </div>
  );
}
