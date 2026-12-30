// Published results from the media mix modeling case study. Keep in step with
// src/app/projects/media-mix-modeling-home-services/page.tsx.
export const spend = [
  { label: 'TV', change: -28 },
  { label: 'Digital', change: 21 },
];
export const leads = { label: 'Adopted the plan', change: 44 };

// Every bar shares one scale and one zero line, so their lengths can be compared.
const changes = [...spend, leads].map(({ change }) => change);
const lowest = Math.min(0, ...changes);
const range = Math.max(0, ...changes) - lowest;
const percent = (value: number) => `${(value / range) * 100}%`;
const zero = percent(-lowest);

const signed = (change: number) => `${change > 0 ? '+' : '\u2212'}${Math.abs(change)}%`;

const row = 'grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 sm:grid-cols-[9rem_1fr_7.5rem]';

function Bar({ change, className }: { change: number; className: string }) {
  return (
    <div className="relative order-last col-span-2 sm:order-none sm:col-span-1" aria-hidden="true">
      <div
        className={className}
        style={{ marginLeft: percent(Math.min(0, change) - lowest), width: percent(Math.abs(change)) }}
      />
      <div className="absolute -inset-y-1.5 w-px bg-ink" style={{ left: zero }} />
    </div>
  );
}

/** What was changed (ad spend, slate), then what happened (leads, burgundy). */
export function MediaMixResults() {
  return (
    <div className="space-y-10">
      <div>
        <p className="font-semibold">What changed: ad spend</p>
        <dl className="mt-4 space-y-5 sm:space-y-4">
          {spend.map(({ label, change }) => (
            <div key={label} className={row}>
              <dt className="text-muted">{label}</dt>
              <Bar change={change} className="h-4 bg-accent-500" />
              <dd className="text-right font-serif text-2xl font-semibold leading-none tabular-nums lining-nums">
                {signed(change)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <p className="font-semibold">What happened: leads, year over year</p>
        <dl className="mt-4 space-y-5">
          <div className={row}>
            <dt className="text-muted">{leads.label}</dt>
            <Bar change={leads.change} className="h-12 bg-primary-600" />
            <dd className="text-right font-serif text-5xl font-semibold leading-none tracking-tight text-primary-600 tabular-nums lining-nums">
              {signed(leads.change)}
            </dd>
          </div>
          <div className={row}>
            <dt className="text-muted">Did not adopt it</dt>
            <dd className="text-right sm:col-span-2">
              Flat or declined
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
