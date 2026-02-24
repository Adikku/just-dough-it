"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { filterPizzas } from "@/lib/pizzas";
import { PizzaCard } from "@/components/PizzaCard";
import { FilterPills } from "@/components/FilterPills";

export default function GalleryPage() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");

  const results = filterPizzas(search, difficulty);
  const isSearching = search.length > 0;

  return (
    <div className="px-5 pt-14 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-accent-green flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
              <path d="M8 12l2 2 4-4" />
            </svg>
          </div>
          <span className="text-lg font-semibold italic text-text-primary">
            Just Dough It
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/favorites" aria-label="Favorites">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6D6C6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </Link>
          <Link href="/settings" aria-label="Settings">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6D6C6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Title */}
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-text-primary">
          {isSearching ? "Search results" : "Discover Pizzas"}
        </h1>
        {isSearching && (
          <p className="text-sm text-text-tertiary mt-1">
            Showing results for &ldquo;{search}&rdquo;
          </p>
        )}
      </div>

      {/* Search Input */}
      <div className="relative mb-4">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9C9B99" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search pizzas..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-border-subtle bg-surface py-3 pl-10 pr-4 text-sm text-text-primary placeholder:text-text-tertiary focus:border-accent-green focus:outline-none focus:ring-1 focus:ring-accent-green"
        />
      </div>

      {/* Filter Pills */}
      <div className="mb-6">
        <FilterPills active={difficulty} onChange={setDifficulty} />
      </div>

      {/* Pizza Grid or Empty State */}
      {results.length > 0 ? (
        <div className="grid grid-cols-2 gap-4">
          {results.map((pizza, index) => (
            <motion.div
              key={pizza.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
            >
              <PizzaCard pizza={pizza} showHeart />
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9C9B99" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <line x1="8" y1="8" x2="14" y2="14" />
              <line x1="14" y1="8" x2="8" y2="14" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-text-primary mb-1">
            No pizzas found
          </h3>
          <p className="text-sm text-text-tertiary text-center mb-4">
            Try a different search term or filter
          </p>
          <button
            onClick={() => {
              setSearch("");
              setDifficulty("all");
            }}
            className="rounded-full bg-accent-green px-6 py-2.5 text-sm font-semibold text-white"
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
}
