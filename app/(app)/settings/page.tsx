"use client";

import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import type { Difficulty } from "@/lib/types";

const skillOptions: { value: Difficulty; label: string }[] = [
  { value: "novice", label: "Novice" },
  { value: "intermediate", label: "Intermediate" },
  { value: "pro", label: "Pro" },
];

export default function SettingsPage() {
  const router = useRouter();
  const {
    userName,
    userEmail,
    isPremium,
    measurementUnit,
    notificationsEnabled,
    skillLevel,
    setMeasurementUnit,
    setNotificationsEnabled,
    setSkillLevel,
    logout,
  } = useAppStore();

  const initials = userName
    ? userName
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="min-h-dvh pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 pt-14 pb-4">
        <button onClick={() => router.back()} className="text-text-primary">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold">Settings</h1>
      </div>

      <div className="px-6 space-y-6">
        {/* Profile card */}
        <div className="flex items-center gap-4 rounded-2xl bg-surface p-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent-green text-lg font-bold text-white">
            {initials}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-text-primary">{userName || "User"}</h2>
              {isPremium && (
                <span className="rounded-full bg-accent-green-light px-2 py-0.5 text-xs font-semibold text-accent-green">
                  Premium
                </span>
              )}
            </div>
            <p className="text-sm text-text-secondary">{userEmail || "user@example.com"}</p>
          </div>
        </div>

        {/* Preferences */}
        <div className="space-y-1">
          <h3 className="px-1 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
            Preferences
          </h3>
          <div className="rounded-2xl bg-surface divide-y divide-border-subtle">
            {/* Measurement units */}
            <div className="flex items-center justify-between p-4">
              <span className="text-sm font-medium text-text-primary">Measurement Units</span>
              <div className="flex gap-1 rounded-xl bg-muted p-1">
                <button
                  onClick={() => setMeasurementUnit("grams")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    measurementUnit === "grams"
                      ? "bg-surface text-text-primary shadow-sm"
                      : "text-text-tertiary"
                  }`}
                >
                  Grams
                </button>
                <button
                  onClick={() => setMeasurementUnit("ounces")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    measurementUnit === "ounces"
                      ? "bg-surface text-text-primary shadow-sm"
                      : "text-text-tertiary"
                  }`}
                >
                  Ounces
                </button>
              </div>
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between p-4">
              <span className="text-sm font-medium text-text-primary">Notifications</span>
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`relative h-7 w-12 rounded-full transition-colors ${
                  notificationsEnabled ? "bg-accent-green" : "bg-border-strong"
                }`}
              >
                <div
                  className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition-transform ${
                    notificationsEnabled ? "translate-x-5" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>

            {/* Skill level */}
            <div className="p-4 space-y-2">
              <span className="text-sm font-medium text-text-primary">Skill Level</span>
              <div className="flex gap-2">
                {skillOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSkillLevel(opt.value)}
                    className={`flex-1 rounded-xl py-2.5 text-xs font-medium transition-colors ${
                      skillLevel === opt.value
                        ? "bg-accent-green text-white"
                        : "border border-border-subtle bg-primary text-text-secondary"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Account */}
        <div className="space-y-1">
          <h3 className="px-1 text-xs font-semibold uppercase tracking-wider text-text-tertiary">
            Account
          </h3>
          <div className="rounded-2xl bg-surface divide-y divide-border-subtle">
            <button className="flex w-full items-center justify-between p-4">
              <span className="text-sm font-medium text-text-primary">Restore Purchases</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9C9B99" strokeWidth="2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <button className="flex w-full items-center justify-between p-4">
              <span className="text-sm font-medium text-text-primary">Privacy Policy</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9C9B99" strokeWidth="2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Log out */}
        <button
          onClick={handleLogout}
          className="w-full rounded-2xl border border-red-200 bg-surface py-4 text-base font-semibold text-red-500"
        >
          Log Out
        </button>

        {/* Version */}
        <p className="text-center text-xs text-text-tertiary pb-4">Just Dough It v1.0.0</p>
      </div>
    </div>
  );
}
