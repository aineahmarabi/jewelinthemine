/** Six earth layers: the one quiet motif. */
export const STRATA = ["#efe9dc", "#e7dfcd", "#ded3bc", "#d3c5a9", "#c7b793", "#b9a67e"];

export default function Strata() {
  return (
    <div className="flex h-1.5" aria-hidden>
      {STRATA.map((c) => (
        <span key={c} className="flex-1" style={{ background: c }} />
      ))}
    </div>
  );
}
