"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";

export default function SignUpPage() {
  const router = useRouter();
  const setAuthenticated = useAppStore((s) => s.setAuthenticated);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const name = email.split("@")[0] || "Pizza Lover";
    setAuthenticated(name, email || "user@example.com");
    router.push("/onboarding/1");
  };

  return (
    <div className="flex min-h-dvh flex-col justify-center px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Create Account</h1>
          <p className="mt-2 text-text-secondary">Sign up to start your pizza journey</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-primary">Email</label>
            <input type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-surface px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-primary">Password</label>
            <input type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-border-subtle bg-surface px-4 py-3.5 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none" />
          </div>
          <button type="submit" className="w-full rounded-2xl bg-accent-green py-4 text-base font-semibold text-white active:bg-accent-green-dark">Sign Up</button>
        </form>

        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-border-subtle" /><span className="text-xs text-text-tertiary">or</span><div className="h-px flex-1 bg-border-subtle" />
        </div>

        <div className="space-y-3">
          <button onClick={() => handleSubmit()} className="flex w-full items-center justify-center gap-3 rounded-2xl border border-border-subtle bg-surface py-3.5 text-sm font-medium text-text-primary">
            <span className="text-lg">G</span> Continue with Google
          </button>
          <button onClick={() => handleSubmit()} className="flex w-full items-center justify-center gap-3 rounded-2xl bg-text-primary py-3.5 text-sm font-medium text-white">
            <span className="text-lg">&#xF8FF;</span> Continue with Apple
          </button>
        </div>

        <p className="text-center text-sm text-text-secondary">
          Already have an account?{" "}<Link href="/login" className="font-semibold text-accent-green">Log In</Link>
        </p>
      </motion.div>
    </div>
  );
}
