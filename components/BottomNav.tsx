"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/calculator", label: "Calculator", icon: "🧮" },
  { href: "/toppings", label: "Toppings", icon: "🍕" },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 safe-bottom bg-[var(--card)] border-t border-[var(--border)] z-40"
      role="navigation"
      aria-label="Main navigation"
    >
      <ul className="flex justify-around items-center min-h-touch px-2">
        {navItems.map(({ href, label, icon }) => {
          const isActive = pathname === href || pathname?.startsWith(href + "/");
          return (
            <li key={href}>
              <Link
                href={href}
                className={`flex flex-col items-center justify-center min-w-touch min-h-touch gap-0.5 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "text-amber-600 dark:text-amber-400 font-medium"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                <span className="text-xl" aria-hidden>
                  {icon}
                </span>
                <span className="text-xs">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
