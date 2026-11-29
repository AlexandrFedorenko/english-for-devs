"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { themeStorageKey } from "@/lib/theme";

const nav = [
  { href: "/", label: "Сьогодні" },
  { href: "/course", label: "Курс" },
  { href: "/cards", label: "Картки" },
  { href: "/practice", label: "Практика" },
  { href: "/tenses", label: "Часи" },
  { href: "/words", label: "Слова" },
  { href: "/phrases", label: "Фрази" },
  { href: "/speaking", label: "Розмова" },
  { href: "/reference", label: "Правила" },
  { href: "/method", label: "Як вчитися" },
];

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // The active tab can still switch themes with storage unavailable.
    }
  }

  return (
    <button type="button" className="btn" onClick={toggleTheme}>
      <span className="theme-option-dark">Світла тема</span>
      <span className="theme-option-light">Темна тема</span>
    </button>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const section = "/" + pathname.split("/")[1];
  const active = ["/lesson", "/test"].includes(section) ? "/course" : section;

  return (
    <nav aria-label="Основна навігація" className="flex flex-wrap gap-x-1 text-sm">
      {nav.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          aria-current={href === pathname ? "page" : href === active ? "location" : undefined}
          className={`flex min-h-11 items-center border-b px-1.5 hover:bg-accent-soft sm:px-2.5 ${
            href === active
              ? "border-accent text-accent"
              : "border-transparent text-muted hover:text-ink"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
