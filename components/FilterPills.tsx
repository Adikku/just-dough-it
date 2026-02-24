"use client";

import { motion } from "framer-motion";

const filters = [
  { value: "all", label: "All" },
  { value: "novice", label: "Novice" },
  { value: "intermediate", label: "Intermediate" },
  { value: "pro", label: "Pro" },
];

interface FilterPillsProps {
  active: string;
  onChange: (value: string) => void;
}

export function FilterPills({ active, onChange }: FilterPillsProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {filters.map((filter) => {
        const isActive = active === filter.value;
        return (
          <motion.button
            key={filter.value}
            whileTap={{ scale: 0.95 }}
            onClick={() => onChange(filter.value)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive
                ? "bg-accent-green text-white"
                : "bg-surface text-text-secondary border border-border-subtle"
            }`}
          >
            {filter.label}
          </motion.button>
        );
      })}
    </div>
  );
}
