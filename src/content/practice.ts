import { z } from "zod";

/** Practice skills tracked on the dashboard. */
export const PracticeSkill = z.enum(["listening", "reading", "writing", "speaking", "fluency"]);
export type PracticeSkill = z.infer<typeof PracticeSkill>;

export const practiceSkills = PracticeSkill.options;

export const practice: Record<PracticeSkill, { title: string; goal: string; minutes: string }> = {
  listening: {
    title: "Аудіювання",
    goal: "Спіймай головну думку на слух і перевір деталі за текстом.",
    minutes: "5–8",
  },
  reading: {
    title: "Читання",
    goal: "Прочитай короткий текст за рівнем і перевір розуміння.",
    minutes: "5–8",
  },
  writing: {
    title: "Письмо",
    goal: "Напиши свій текст, звір зі зразком і виправ одне речення.",
    minutes: "8–12",
  },
  speaking: {
    title: "Говоріння",
    goal: "Розіграй ситуацію, постав уточнювальне запитання і повтори виправлену фразу.",
    minutes: "8–12",
  },
  fluency: {
    title: "Плавність мовлення",
    goal: "Перекажи той самий зміст тричі з меншими паузами.",
    minutes: "4–6",
  },
};
