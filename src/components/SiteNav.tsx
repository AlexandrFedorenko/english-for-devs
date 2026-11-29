"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { themeStorageKey } from "@/lib/theme";
import { BrandMark } from "./BrandMark";

const nav = [
  { href: "/", label: "Сьогодні" },
  { href: "/course", label: "Курс" },
  { href: "/cards", label: "Картки" },
  { href: "/practice", label: "Практика" },
  { href: "/mistakes", label: "Помилки" },
  { href: "/tenses", label: "Часи" },
  { href: "/words", label: "Слова" },
  { href: "/phrases", label: "Фрази" },
  { href: "/speaking", label: "Розмова" },
  { href: "/reference", label: "Правила" },
  { href: "/placement", label: "З чого почати" },
  { href: "/method", label: "Як вчитися" },
  { href: "/settings", label: "Налаштування" },
];

const icon = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Sun in the dark theme (switch to light), moon in the light theme. */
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
    <button type="button" className="btn px-2.5" onClick={toggleTheme} aria-label="Змінити тему">
      <span className="theme-option-dark" title="Світла тема">
        <svg {...icon}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      </span>
      <span className="theme-option-light" title="Темна тема">
        <svg {...icon}>
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </span>
    </button>
  );
}

/** Compact header with a slide-out menu, so lessons get the whole screen. */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const section = "/" + pathname.split("/")[1];
  const active = ["/lesson", "/test", "/checkpoint"].includes(section) ? "/course" : section;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
        <div className="mx-auto flex min-h-14 max-w-5xl items-center gap-2 px-3 sm:px-6">
          <button
            type="button"
            className="btn px-2.5"
            aria-label="Меню"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            <svg {...icon}>
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Link href="/" className="flex min-h-11 items-center gap-2" aria-label="Help English">
            <BrandMark className="size-8" />
            <span className="leading-tight">
              <span lang="en" className="brand-name block text-base font-bold tracking-wide">
                Help English
              </span>
              <span className="block font-mono text-[10px] tracking-widest text-muted uppercase">
                by Agendojo
              </span>
            </span>
          </Link>
          <span className="flex-1" />
          <span className="hidden text-sm text-muted sm:inline">
            {nav.find((n) => n.href === active)?.label}
          </span>
          <ThemeToggle />
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Закрити меню"
            onClick={() => setOpen(false)}
          />
          <nav
            id="site-menu"
            aria-label="Основна навігація"
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col gap-1 overflow-y-auto border-r border-line bg-surface p-3 shadow-xl"
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="eyebrow">Меню</span>
              <button
                type="button"
                className="btn px-2.5"
                aria-label="Закрити меню"
                onClick={() => setOpen(false)}
              >
                <svg {...icon}>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            {nav.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                aria-current={href === pathname ? "page" : href === active ? "location" : undefined}
                className={`flex min-h-11 items-center rounded-md px-3 ${
                  href === active
                    ? "bg-accent-soft font-semibold text-accent"
                    : "text-muted hover:bg-accent-soft hover:text-ink"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
