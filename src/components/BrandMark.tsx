/**
 * Help English mark, in the Agendojo visual language: a speech bubble under the
 * dojo's vermilion roof line, with the cyan "voice" dot. Colors follow the theme.
 */
export function BrandMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" fill="none">
      <path d="M8 16 Q32 8 56 16" stroke="var(--vermilion)" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M14 22 H50 a4 4 0 0 1 4 4 V44 a4 4 0 0 1 -4 4 H27 L18 56 V48 H14 a4 4 0 0 1 -4 -4 V26 a4 4 0 0 1 4 -4 Z"
        stroke="var(--text)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M24 29 H18 V41 H24 M18 35 H23 M29 41 V29 L37 41 V29"
        stroke="var(--text)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="45" cy="35" r="3.5" fill="var(--cyan)" />
    </svg>
  );
}
