import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav, ThemeToggle } from "@/components/SiteNav";
import { initializeTheme } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Help English",
  description: "Особистий курс англійської A0–C2 з ухилом в ІТ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body className="min-h-screen antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-surface focus:p-3"
        >
          До основного вмісту
        </a>
        <header className="border-b border-line bg-surface">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="flex min-h-16 flex-wrap items-center justify-between gap-2 border-b border-line py-2">
              <Link
                href="/"
                className="flex min-h-11 items-center gap-2"
                aria-label="Help English"
                lang="en"
              >
                <span className="brand-mark size-8 shrink-0" aria-hidden="true" />
                <span className="brand-name hidden text-lg font-bold tracking-widest uppercase sm:inline">
                  Agendojo
                </span>
                <span className="font-mono text-xs tracking-widest text-accent uppercase sm:border-l sm:border-line sm:pl-3">
                  Help English
                </span>
              </Link>
              <div className="flex items-center gap-2">
                <Link href="/settings" className="btn">
                  Налаштування
                </Link>
                <ThemeToggle />
              </div>
            </div>
            <SiteNav />
          </div>
        </header>
        <main id="main" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
          {children}
        </main>
      </body>
    </html>
  );
}
