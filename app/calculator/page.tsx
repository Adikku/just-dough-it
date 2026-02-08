"use client";

import { BottomNav } from "@/components/BottomNav";
import { DoughProperties } from "@/components/DoughProperties";

export default function CalculatorPage() {
  return (
    <>
      <main className="pb-24 px-4 pt-6">
        <h1 className="text-2xl font-semibold mb-6">Calculator</h1>
        <DoughProperties />
      </main>
      <BottomNav />
    </>
  );
}
