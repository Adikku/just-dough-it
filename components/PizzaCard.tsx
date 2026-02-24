"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Pizza } from "@/lib/types";
import { useAppStore } from "@/lib/store";

interface PizzaCardProps {
  pizza: Pizza;
  showHeart?: boolean;
}

export function PizzaCard({ pizza, showHeart }: PizzaCardProps) {
  const isPremium = useAppStore((s) => s.isPremium);
  const isLocked = pizza.isPremium && !isPremium;

  return (
    <Link href={isLocked ? `/paywall?pizza=${pizza.id}` : `/pizza/${pizza.id}`}>
      <motion.div
        whileTap={{ scale: 0.98 }}
        className="relative overflow-hidden rounded-2xl bg-surface shadow-sm"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={pizza.image}
            alt={pizza.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
          {isLocked && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm">
              <div className="rounded-full bg-white/90 p-2">
                <LockIcon />
              </div>
            </div>
          )}
        </div>
        <div className="p-3">
          <h3 className="font-semibold text-text-primary text-sm">{pizza.name}</h3>
          <p className="text-xs text-text-tertiary capitalize">{pizza.difficulty}</p>
        </div>
        {showHeart && (
          <div className="absolute top-2 right-2">
            <HeartBadge pizzaId={pizza.id} />
          </div>
        )}
      </motion.div>
    </Link>
  );
}

function HeartBadge({ pizzaId }: { pizzaId: string }) {
  const favorites = useAppStore((s) => s.favorites);
  const isFav = favorites.includes(pizzaId);

  return (
    <div className={`rounded-full p-1.5 ${isFav ? "text-red-500" : "text-white"}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1918" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}
