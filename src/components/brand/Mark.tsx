// The K mark: a ruled page. The upright of the K is the margin line, so it
// runs the full height and the strokes run off the page edge.
// `color` is the page, `--mark-k` is the letter.
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <clipPath id="mark-page">
        <rect width="32" height="32" rx="3" />
      </clipPath>
      <g clipPath="url(#mark-page)">
        <rect width="32" height="32" fill="currentColor" />
        <path
          d="M9.5 -2V34M9.5 20.5L29 -2M16.5 13L30 34"
          fill="none"
          stroke="var(--mark-k)"
          strokeWidth="5"
        />
      </g>
    </svg>
  );
}
