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
    <div>
      <p className="font-semibold text-gray-900">What changed</p>
      <dl className="mt-5 space-y-5">
        {results.map(({ label, change }) => {
          const width = (Math.abs(change) / range) * 100;
          const isRise = change > 0;
          return (
            <div key={label}>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-gray-700">{label}</dt>
                <dd className="text-xl font-bold text-gray-900 tabular-nums">
                  {isRise ? '+' : '\u2212'}{Math.abs(change)}%
                </dd>
              </div>
              <div className="relative mt-2 h-4" aria-hidden="true">
                <div
                  className={`absolute inset-y-0 bg-primary-700 ${isRise ? 'rounded-r' : 'rounded-l'}`}
                  style={{ left: `${isRise ? zero : zero - width}%`, width: `${width}%` }}
                />
                <div className="absolute -inset-y-1 w-px bg-gray-500" style={{ left: `${zero}%` }} />
              </div>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
