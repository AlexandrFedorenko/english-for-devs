"use client";

import Link from "next/link";
import { useSyncExternalStore, type ReactNode } from "react";
import { findLessonResume, lessonSteps, type ResumeLesson } from "@/lib/lesson-session";

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("pageshow", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("pageshow", callback);
  };
}

const serverSnapshot = () => "";

/** Offers to continue an unfinished lesson saved in localStorage, else shows `children`. */
export function HomeStart({
  candidates,
  children,
}: {
  candidates: ResumeLesson[];
  children: ReactNode;
}) {
  const saved = useSyncExternalStore(
    subscribeToStorage,
    () => {
      try {
        const resume = findLessonResume(candidates, localStorage);
        return resume ? `${resume.id}:${resume.step}` : "";
      } catch {
        return "";
      }
    },
    serverSnapshot,
  );
  const [id, step] = saved.split(":");
  const lesson = candidates.find((candidate) => candidate.id === id);
  if (!lesson) return children;

  return (
    <>
      <h1 className="text-3xl sm:text-4xl">План на сьогодні</h1>
      <section className="practice-grid hud space-y-4 border border-line p-5 sm:p-8">
        <div className="space-y-2">
          <h2 lang="en" className="text-2xl">
            {lesson.title}
          </h2>
          <p className="text-sm text-muted">
            {lesson.id.toUpperCase()} · {lessonSteps[Number(step)]}
          </p>
        </div>
        <Link href={`/lesson/${lesson.id}`} className="btn btn-primary">
          Продовжити урок
        </Link>
      </section>
    </>
  );
}
