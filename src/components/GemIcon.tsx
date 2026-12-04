/** A brilliant-cut gem in any colour, drawn as six facets. */
function mix(hex: string, to: string, t: number) {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = p(hex);
  const b = p(to);
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(",")})`;
}

export default function GemIcon({ color, className = "" }: { color: string; className?: string }) {
  const W = "#ffffff";
  const K = "#000000";
  return (
    <svg viewBox="0 0 100 90" className={className} aria-hidden>
      <polygon points="28,6 72,6 62,34 38,34" fill={mix(color, W, 0.42)} />
      <polygon points="28,6 38,34 4,34" fill={mix(color, W, 0.14)} />
      <polygon points="72,6 96,34 62,34" fill={mix(color, K, 0.1)} />
      <polygon points="4,34 38,34 50,88" fill={mix(color, K, 0.18)} />
      <polygon points="38,34 62,34 50,88" fill={mix(color, W, 0.04)} />
      <polygon points="62,34 96,34 50,88" fill={mix(color, K, 0.34)} />
      <path
        d="M28 6H72L96 34L50 88L4 34Z M4 34H96 M38 34L28 6 M62 34L72 6 M38 34L50 88 M62 34L50 88"
        fill="none"
        stroke="rgba(255,255,255,.4)"
        strokeWidth=".8"
        strokeLinejoin="round"
      />
    </svg>
  );
}
