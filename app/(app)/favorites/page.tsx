"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { getPizzaById } from "@/lib/pizzas";
import Link from "next/link";

export default function FavoritesPage() {
  const router = useRouter();
  const { favorites, toggleFavorite } = useAppStore();

  const favoritePizzas = favorites
    .map((id) => getPizzaById(id))
    .filter(Boolean);

  return (
    <div className="min-h-dvh">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 pt-14 pb-4">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="#E53935" stroke="#E53935" strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
        <h1 className="text-lg font-semibold text-text-primary">Favorites</h1>
        {favoritePizzas.length > 0 && (
          <span className="rounded-full bg-accent-green px-2.5 py-0.5 text-xs font-bold text-white">
            {favoritePizzas.length}
          </span>
        )}
      </div>

      {favoritePizzas.length > 0 ? (
        <div className="px-6 space-y-3 pb-6">
          {favoritePizzas.map((pizza, i) => {
            if (!pizza) return null;
            return (
              <motion.div
                key={pizza.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="flex items-center gap-4 rounded-2xl bg-surface p-3">
                  <Link
                    href={`/pizza/${pizza.id}`}
                    className="flex flex-1 items-center gap-4"
                  >
                    <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={pizza.image}
                        alt={pizza.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-text-primary">{pizza.name}</h3>
                      <p className="text-xs text-text-tertiary capitalize">{pizza.difficulty}</p>
                      <p className="mt-1 text-xs text-text-secondary line-clamp-2">
                        {pizza.description}
                      </p>
                    </div>
                  </Link>
                  <button
                    onClick={() => toggleFavorite(pizza.id)}
                    className="flex-shrink-0 p-2 text-red-500"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center px-8 py-24 space-y-4">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9C9B99" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-text-primary">No favorites yet</h2>
          <p className="text-sm text-text-secondary text-center leading-relaxed">
            Browse the gallery and tap the heart on{"\n"}pizzas you love to save them here.
          </p>
          <button
            onClick={() => router.push("/gallery")}
            className="mt-2 rounded-2xl bg-accent-green px-8 py-3.5 text-base font-semibold text-white"
          >
            Browse Gallery
          </button>
        </div>
      )}
    </div>
  );
}
