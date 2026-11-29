import type { Metadata } from "next";
import { SelectionSaver } from "@/components/SelectionSaver";
import { SiteHeader } from "@/components/SiteNav";
import { initializeTheme } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: "Help English",
  description: "Особистий курс англійської A0–C2 з ухилом в ІТ — Help English by Agendojo",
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
        <SiteHeader />
        <main id="main" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
          {children}
        </main>
        <SelectionSaver />
      </body>
    </html>
  );
}
