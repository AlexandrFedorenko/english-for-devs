"use client";

import { useEffect, useRef, useState } from "react";
import { lookupTranslation, quickSaveCard } from "@/app/actions";
import { exampleMatches } from "@/lib/personal-card-text";
import { speak, SpeakerIcon } from "./Speak";

/*
 * Select any English word or phrase on a page and a small toolbar appears:
 * translate (from the course's own glossary, with Google Translate as a fallback),
 * listen, and add to the personal cards. A saved card keeps the sentence it came
 * from as its example, plus that sentence's translation when the page provides
 * one via data-uk.
 */

interface Picked {
  en: string;
  example: string;
  exampleUk: string;
  x: number;
  top: number;
  bottom: number;
}

type Panel = "none" | "translate" | "add";

const MAX_WORDS = 8;

function pick(): Picked | null {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return null;
  const en = selection
    .toString()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
  if (!en || !/[a-z]/i.test(en) || /\p{Script=Cyrillic}/u.test(en)) return null;
  if (en.length > 160 || en.split(" ").length > MAX_WORDS) return null;

  const range = selection.getRangeAt(0);
  const node = range.commonAncestorContainer;
  const element = node instanceof Element ? node : node.parentElement;
  if (!element || element.closest("input, textarea, [contenteditable], [data-selection-saver]")) {
    return null;
  }

  // Only an English source text makes a good example sentence.
  const source = element.closest<HTMLElement>('[lang="en"]');
  const sentence = (source?.textContent ?? "").replace(/\s+/g, " ").trim();
  const useSentence =
    !!source &&
    sentence !== en &&
    sentence.length <= 500 &&
    exampleMatches(sentence, en).length === 1;
  const rect = range.getBoundingClientRect();
  return {
    en,
    example: useSentence ? sentence : "",
    exampleUk: useSentence ? (source.closest<HTMLElement>("[data-uk]")?.dataset.uk ?? "") : "",
    x: Math.min(Math.max(rect.left + rect.width / 2, 150), window.innerWidth - 150),
    top: rect.top,
    bottom: rect.bottom,
  };
}

function TranslateIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M4 5h8M8 3v2m2.5 0c-.8 3.6-3 6.5-6.5 8m2-4.5c1.2 1.9 3 3.4 5 4.5" />
      <path d="m13 21 4-9 4 9m-6.8-3h5.6" />
    </svg>
  );
}

function AddIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M6 3h9a2 2 0 0 1 2 2v6M6 3a2 2 0 0 0-2 2v16l6-4 3 2" />
      <path d="M19 15v6m-3-3h6" />
    </svg>
  );
}

function googleTranslateUrl(text: string) {
  return `https://translate.google.com/?sl=en&tl=uk&op=translate&text=${encodeURIComponent(text)}`;
}

export function SelectionSaver() {
  const [picked, setPicked] = useState<Picked | null>(null);
  const [panel, setPanel] = useState<Panel>("none");
  const [translations, setTranslations] = useState<string[] | null>(null);
  const [en, setEn] = useState("");
  const [uk, setUk] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const panelRef = useRef<Panel>("none");
  const timer = useRef<number | undefined>(undefined);
  const pickedEn = useRef<string | undefined>(undefined);

  useEffect(() => {
    panelRef.current = panel;
  }, [panel]);

  useEffect(() => {
    function refresh() {
      // While the learner types in the add form the selection may collapse: keep the panel.
      if (panelRef.current === "add") return;
      const next = pick();
      if (next?.en !== pickedEn.current) {
        setPanel("none");
        setTranslations(null);
        setMessage(null);
      }
      pickedEn.current = next?.en;
      setPicked(next);
    }
    function onChange() {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(refresh, 250);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setPanel("none");
        setPicked(null);
      }
    }
    document.addEventListener("selectionchange", onChange);
    window.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("selectionchange", onChange);
      window.removeEventListener("scroll", refresh);
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer.current);
    };
  }, []);

  async function loadTranslations(text: string): Promise<string[]> {
    if (translations) return translations;
    const found = await lookupTranslation(text);
    setTranslations(found);
    return found;
  }

  function close() {
    pickedEn.current = undefined;
    setPanel("none");
    setPicked(null);
    setMessage(null);
    setTranslations(null);
  }

  async function openAdd(text: string) {
    setEn(text);
    setUk("");
    setMessage(null);
    setPanel("add");
    const found = await loadTranslations(text);
    setUk((current) => current || found[0] || "");
  }

  async function save(event: React.FormEvent) {
    event.preventDefault();
    if (!picked) return;
    setSaving(true);
    const example = picked.example && exampleMatches(picked.example, en).length === 1;
    const result = await quickSaveCard({
      en,
      uk,
      example: example ? picked.example : "",
      exampleUk: example ? picked.exampleUk : "",
    });
    setSaving(false);
    if (result === "saved" || result === "duplicate") {
      setMessage(
        result === "saved"
          ? "Додано ✓ Чекає в тренажері «Мої слова»"
          : "Це слово вже є в словнику ✓",
      );
      window.getSelection()?.removeAllRanges();
      window.setTimeout(close, 1400);
    } else {
      setMessage(result);
    }
  }

  if (!picked) return null;

  // Below the selection, or above it when there is no room at the bottom.
  const height = panel === "add" ? 250 : panel === "translate" ? 150 : 48;
  const below = picked.bottom + 8 + height < window.innerHeight;
  const top = below ? picked.bottom + 8 : Math.max(8, picked.top - 8 - height);
  const iconButton = "btn min-h-9 gap-1.5 px-2.5 py-1.5 text-sm normal-case";

  return (
    <div
      data-selection-saver
      className="fixed z-50 w-max max-w-[19rem] -translate-x-1/2"
      style={{ left: picked.x, top }}
      // Keep the text selected while pressing the toolbar buttons.
      onPointerDown={(event) => {
        if (!(event.target as HTMLElement).closest("input, a")) event.preventDefault();
      }}
    >
      <div className="card space-y-2 p-1.5 shadow-lg">
        <div role="toolbar" aria-label={`Дії зі словом ${picked.en}`} className="flex gap-1">
          <button
            type="button"
            className={iconButton}
            aria-pressed={panel === "translate"}
            title="Перекласти"
            onClick={() => {
              if (panel === "translate") return setPanel("none");
              setPanel("translate");
              void loadTranslations(picked.en);
            }}
          >
            <TranslateIcon />
            Перекласти
          </button>
          <button
            type="button"
            className={iconButton}
            title="Прослухати"
            aria-label={`Прослухати: ${picked.en}`}
            onClick={() => speak(picked.en)}
          >
            <SpeakerIcon />
          </button>
          <button
            type="button"
            className={iconButton}
            aria-pressed={panel === "add"}
            title="Додати в словник для повторення"
            aria-label={`Додати в словник: ${picked.en}`}
            onClick={() => (panel === "add" ? setPanel("none") : void openAdd(picked.en))}
          >
            <AddIcon />
          </button>
        </div>

        {panel === "translate" && (
          <div className="space-y-1 px-1.5 pb-1 text-sm" role="status">
            <p lang="en" className="en font-semibold">
              {picked.en}
            </p>
            {translations === null ? (
              <p className="text-muted">Шукаю…</p>
            ) : translations.length ? (
              <ul className="space-y-0.5">
                {translations.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            ) : (
              <p className="text-muted">У словнику курсу цього слова немає.</p>
            )}
            <a
              href={googleTranslateUrl(picked.en)}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-accent underline underline-offset-4"
            >
              {translations?.length ? "Інші значення" : "Перекласти в Google"} ↗
            </a>
          </div>
        )}

        {panel === "add" && (
          <form onSubmit={save} className="space-y-2 px-1.5 pb-1">
            <label className="block space-y-1 text-sm">
              <span className="text-muted">Англійською</span>
              <input
                lang="en"
                className="input w-full"
                value={en}
                maxLength={160}
                onChange={(event) => setEn(event.target.value)}
              />
            </label>
            <label className="block space-y-1 text-sm">
              <span className="text-muted">Переклад або підказка</span>
              <input
                className="input w-full"
                value={uk}
                maxLength={200}
                required
                autoFocus
                onChange={(event) => setUk(event.target.value)}
              />
            </label>
            {picked.example && (
              <p className="text-xs text-muted">
                Приклад:{" "}
                <span lang="en" className="en">
                  {picked.example}
                </span>
              </p>
            )}
            {message && (
              <p
                role="status"
                className={`text-sm ${message.includes("✓") ? "text-good" : "text-bad"}`}
              >
                {message}
              </p>
            )}
            <div className="flex gap-2">
              <button type="submit" className="btn btn-primary" disabled={saving || !uk.trim()}>
                {saving ? "Зберігаю…" : "Зберегти"}
              </button>
              <button type="button" className="btn" onClick={close}>
                Скасувати
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
