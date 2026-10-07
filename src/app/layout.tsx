import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Help English",
  description: "Особистий курс англійської A0–B2 з ухилом в ІТ",
};

const nav = [
  { href: "/", label: "Сьогодні" },
  { href: "/course", label: "Курс" },
  { href: "/cards", label: "Картки" },
  { href: "/tenses", label: "Часи" },
  { href: "/words", label: "Слова" },
  { href: "/phrases", label: "Фрази" },
  { href: "/speaking", label: "Розмова" },
  { href: "/reference", label: "Правила" },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk">
      <body className="min-h-screen antialiased">
        <header className="border-b border-line">
          <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
            <Link href="/" className="en text-xl font-semibold tracking-tight">
              Help English
            </Link>
            <nav className="flex gap-1 text-sm">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="rounded-md px-3 py-1.5 text-muted hover:bg-accent-soft hover:text-ink"
                >
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
