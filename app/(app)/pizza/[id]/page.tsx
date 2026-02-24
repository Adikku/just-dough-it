"use client";

import { useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { getPizzaById } from "@/lib/pizzas";
import { useAppStore } from "@/lib/store";
import { Toast } from "@/components/Toast";

export default function PizzaDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const pizza = getPizzaById(id);

  const isPremium = useAppStore((s) => s.isPremium);
  const favorites = useAppStore((s) => s.favorites);
  const toggleFavorite = useAppStore((s) => s.toggleFavorite);
  const setCalculatorPizzaId = useAppStore((s) => s.setCalculatorPizzaId);

  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const dismissToast = useCallback(() => setToastVisible(false), []);

  if (!pizza) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-primary">
        <p className="text-text-secondary">Pizza not found</p>
      </div>
    );
  }

  const isFavorited = favorites.includes(pizza.id);
  const isLocked = pizza.isPremium && !isPremium;

  const handleToggleFavorite = () => {
    toggleFavorite(pizza.id);
    const willBeFavorited = !isFavorited;
    setToastMessage(
      willBeFavorited ? "Added to Favorites" : "Removed from Favorites"
    );
    setToastVisible(true);
  };

  const handleMakeThisPizza = () => {
    setCalculatorPizzaId(pizza.id);
  };

  // Locked / Premium gate state
  if (isLocked) {
    return (
      <div className="min-h-dvh bg-primary pb-24">
        {/* Header */}
        <div className="relative z-10 flex items-center gap-3 px-5 pt-14 pb-4">
          <button onClick={() => router.back()} aria-label="Go back">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1918" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          <h1 className="text-lg font-semibold text-text-primary truncate">
            {pizza.name}
          </h1>
        </div>

        {/* Hero Image */}
        <div className="relative w-full aspect-[16/10] overflow-hidden">
          <Image
            src={pizza.image}
            alt={pizza.name}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        </div>

        {/* Lock Content */}
        <div className="flex flex-col items-center px-8 py-12">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#6D6C6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-text-primary mb-2">
            Premium Recipe
          </h2>
          <p className="text-sm text-text-secondary text-center mb-8">
            This recipe is exclusively available for premium members. Unlock to
            access all pro-level recipes.
          </p>
          <Link
            href={`/paywall?pizza=${pizza.id}`}
            className="w-full rounded-2xl bg-accent-green py-4 text-center text-base font-semibold text-white mb-3"
          >
            Unlock Premium &mdash; $3.99
          </Link>
          <button className="text-sm text-text-tertiary underline">
            Restore Purchase
          </button>
        </div>
      </div>
    );
  }

  // Normal (unlocked) detail view
  return (
    <div className="min-h-dvh bg-primary pb-24">
      {/* Header */}
      <div className="relative z-10 flex items-center gap-3 px-5 pt-14 pb-4">
        <button onClick={() => router.back()} aria-label="Go back">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1918" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold text-text-primary truncate">
          {pizza.name}
        </h1>
      </div>

      {/* Hero Image */}
      <div className="relative w-full aspect-[16/10] overflow-hidden">
        <Image
          src={pizza.image}
          alt={pizza.name}
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </div>

      {/* Content */}
      <div className="px-5 py-6">
        {/* Name + Favorite */}
        <div className="flex items-start justify-between mb-3">
          <h2 className="text-2xl font-bold text-text-primary">{pizza.name}</h2>
          <motion.button
            whileTap={{ scale: 1.3 }}
            onClick={handleToggleFavorite}
            aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
            className="mt-1"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill={isFavorited ? "#E53935" : "none"}
              stroke={isFavorited ? "#E53935" : "#6D6C6A"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </motion.button>
        </div>

        {/* Description */}
        <p className="text-sm text-text-secondary mb-4 leading-relaxed">
          {pizza.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {pizza.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-accent-green-light px-3 py-1 text-xs font-medium text-accent-green"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Ingredients */}
        <div>
          <h3 className="text-base font-semibold text-text-primary mb-3">
            The Vision:
          </h3>
          <ul className="space-y-2">
            {pizza.ingredients.map((ingredient) => (
              <li key={ingredient} className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-accent-green flex-shrink-0" />
                <span className="text-sm text-text-secondary">{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-20 left-0 right-0 z-40 px-5 pb-4 pt-6 bg-gradient-to-t from-primary via-primary">
        <Link
          href={`/calculator?pizza=${pizza.id}`}
          onClick={handleMakeThisPizza}
          className="block w-full rounded-2xl bg-accent-green py-4 text-center text-base font-semibold text-white"
        >
          Make This Pizza &rarr;
        </Link>
      </div>

      {/* Toast */}
      <Toast
        message={toastMessage}
        visible={toastVisible}
        onDismiss={dismissToast}
      />
    </div>
  );
}
