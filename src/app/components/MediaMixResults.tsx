// Published results from the media mix modeling case study. Keep in step with
// src/app/projects/media-mix-modeling-home-services/page.tsx.
const results = [
  { label: 'Leads in markets that adopted the plan', change: 44 },
  { label: 'Digital ad spend', change: 21 },
  { label: 'TV ad spend', change: -28 },
];

const largestDrop = Math.max(0, ...results.map((result) => -result.change));
const largestRise = Math.max(0, ...results.map((result) => result.change));
const range = largestDrop + largestRise;
const zero = (largestDrop / range) * 100;

/** Bar chart of percent changes: increases run right of the zero line, cuts run left. */
export function MediaMixResults() {
  return (
    <dl className="space-y-6">
      {results.map(({ label, change }) => {
        const width = (Math.abs(change) / range) * 100;
        const isRise = change > 0;
        return (
          <div key={label}>
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-muted">{label}</dt>
              <dd className="font-serif text-4xl font-semibold leading-none tracking-tight tabular-nums lining-nums">
                {isRise ? '+' : '\u2212'}{Math.abs(change)}%
              </dd>
            </div>
            <div className="relative mt-3 h-5" aria-hidden="true">
              <div
                className={`absolute inset-y-0 ${isRise ? 'bg-primary-600' : 'bg-accent-500'}`}
                style={{ left: `${isRise ? zero : zero - width}%`, width: `${width}%` }}
              />
              <div className="absolute -inset-y-1 w-px bg-ink" style={{ left: `${zero}%` }} />
            </div>
          </div>
        );
      })}
    </dl>
  );
}
