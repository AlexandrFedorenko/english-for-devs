import { PlacementRunner } from "@/components/PlacementRunner";
import { courseOrder, lessons, lexicon } from "@/content";
import { PLACEMENT_PASS, PLACEMENT_PER_LEVEL, placement } from "@/content/placement";

export const metadata = { title: "З чого почати · Help English" };

/** Placement test: six questions per level, suggests the lesson to start from. */
export default function PlacementPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">З чого почати</h1>
        <p className="mt-2 text-muted">
          Тест-розподіл: по {PLACEMENT_PER_LEVEL} запитань на кожен рівень, від A0 до C2. Поки
          відповідаєш правильно щонайменше на {PLACEMENT_PASS}, рівень підвищується. Займе 5–15
          хвилин. Наприкінці підкажемо, з якого уроку почати.
        </p>
      </div>
      <PlacementRunner
        sections={placement}
        pass={PLACEMENT_PASS}
        order={courseOrder}
        lexicon={[...lexicon]}
        titles={Object.fromEntries(
          [...lessons].map(([id, l]) => [id, `${id.toUpperCase()} · ${l.title}`]),
        )}
      />
    </div>
  );
}
