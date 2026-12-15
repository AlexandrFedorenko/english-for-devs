/** 0–3 stars of a word pack, read out as text for screen readers. */
export function PackStars({ stars }: { stars: number }) {
  return (
    <span className="inline-flex gap-0.5 text-accent" role="img" aria-label={`Зірок: ${stars} з 3`}>
      {[1, 2, 3].map((n) => (
        <span key={n} aria-hidden="true" className={n <= stars ? "" : "opacity-25"}>
          ★
        </span>
      ))}
    </span>
  );
}
