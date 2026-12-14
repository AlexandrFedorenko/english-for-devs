import { TaskRating, taskRatings } from "@/content/assessment";

/** Self-rating radio buttons: independently / with support / not yet. */
export function TaskRatingFields() {
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 font-semibold">Як вдалося виконати завдання?</legend>
      {TaskRating.options.map((rating) => (
        <label key={rating} className="flex cursor-pointer items-center gap-2">
          <input type="radio" name="rating" value={rating} required className="accent-accent" />
          {taskRatings[rating]}
        </label>
      ))}
    </fieldset>
  );
}
