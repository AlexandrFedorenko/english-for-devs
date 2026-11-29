"use client";

import { useEffect, useRef, useState } from "react";
import { quickSaveCard } from "@/app/actions";
import { exampleMatches } from "@/lib/personal-card-text";

/*
 * Select any English word or phrase on a page → "+ У картки". The learner adds
 * the translation and the card goes to the FSRS queue, with the sentence it came
 * from as the example (and its translation, when the text provides one via data-uk).
 */

interface Picked {
  en: string;
  example: string;
  exampleUk: string;
  x: number;
  y: number;
}

const MAX_WORDS = 8;

function pick(): Picked | null {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || !selection.rangeCount) return null;
  const en = selection
    .toString()
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
  if (!en || !/[a-z]/i.test(en) || en.length > 160 || en.split(" ").length > MAX_WORDS) return null;

  const range = selection.getRangeAt(0);
  const node = range.commonAncestorContainer;
  const element = node instanceof Element ? node : node.parentElement;
  if (!element || element.closest("input, textarea, [contenteditable], [data-selection-saver]")) {
    return null;
  }
  const source = element.closest<HTMLElement>('[lang="en"]');
  if (!source) return null;

  const sentence = (source.textContent ?? "").replace(/\s+/g, " ").trim();
  const useSentence =
    sentence !== en && sentence.length <= 500 && exampleMatches(sentence, en).length === 1;
  const rect = range.getBoundingClientRect();
  return {
    en,
    example: useSentence ? sentence : "",
    exampleUk: useSentence ? (source.closest<HTMLElement>("[data-uk]")?.dataset.uk ?? "") : "",
    x: Math.min(Math.max(rect.left + rect.width / 2, 120), window.innerWidth - 120),
    y: rect.bottom + 8,
  };
}

export function SelectionSaver() {
  const [picked, setPicked] = useState<Picked | null>(null);
  const [open, setOpen] = useState(false);
  const [en, setEn] = useState("");
  const [uk, setUk] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const openRef = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    function onChange() {
      if (openRef.current) return;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setPicked(pick()), 250);
    }
    function onScroll() {
      // Follow the selection while the page scrolls.
      if (!openRef.current) setPicked(pick());
    }
    document.addEventListener("selectionchange", onChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("selectionchange", onChange);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer.current);
    };
  }, []);

  function close() {
    setOpen(false);
    setPicked(null);
    setMessage(null);
    setUk("");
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
      setMessage(result === "saved" ? "Додано в картки ✓" : "Така картка вже є ✓");
      window.getSelection()?.removeAllRanges();
      window.setTimeout(close, 1400);
    } else {
      setMessage(result);
    }
  }

  if (!picked) return null;

  return (
    <div
      data-selection-saver
      className="fixed z-50 -translate-x-1/2"
      style={{ left: picked.x, top: Math.min(picked.y, window.innerHeight - (open ? 220 : 56)) }}
    >
      {!open ? (
        <button
          type="button"
          className="btn btn-primary shadow-lg"
          // Keep the text selected while pressing the button.
          onPointerDown={(event) => event.preventDefault()}
          onClick={() => {
            setEn(picked.en);
            setUk("");
            setMessage(null);
            setOpen(true);
          }}
        >
          + У картки
        </button>
      ) : (
        <form
          onSubmit={save}
          onKeyDown={(event) => event.key === "Escape" && close()}
          className="card w-72 space-y-2 p-3 shadow-lg"
        >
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
  );
}
