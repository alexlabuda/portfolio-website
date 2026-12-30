// Simulated viewing. Always show it in a Figure whose caption says so.
// One digit per day for four weeks: 0 = didn't watch, 1 to 3 = a little to a lot.
const groups = [
  {
    treatment: 'Offered ways to stay, such as pausing instead of canceling, and premium upgrades.',
    segments: [{ name: 'Super', days: '3233323 3323233 2333332 3233233' }],
  },
  {
    treatment: 'Sent messages matched to their stage, through the customer data platform and email.',
    segments: [
      { name: 'High', days: '2022032 0230223 2203032 0222023' },
      { name: 'Moderate', days: '0100022 0010021 1000022 0100012' },
      { name: 'Low', days: '0000010 0000000 0001000 0000001' },
    ],
  },
  {
    treatment: 'Left out of re-engagement campaigns, because a reminder could prompt them to cancel.',
    segments: [{ name: 'Dormant', days: '0000000 0000000 0000000 0000000' }],
  },
];

/** The same rows without their groups, for the small drawing in project lists. */
export const viewing = groups.flatMap(({ segments }) => segments);

// Share of the space for one day, so dots never touch however narrow the chart is.
const sizes = ['w-1 bg-muted opacity-50', 'w-[45%] bg-primary-600', 'w-[66%] bg-primary-600', 'w-[88%] bg-primary-600'];
const columns = 'grid gap-x-10 gap-y-4 lg:grid-cols-[3fr_2fr]';
const line = 'grid gap-x-4 gap-y-2 sm:grid-cols-[6.5rem_1fr] sm:items-center';
const weeksGrid = 'grid grid-cols-4 gap-x-3 sm:gap-x-5';

/** Each segment's viewing over four weeks, a dot per day, beside how marketing treats it. */
export function ViewingPatterns() {
  return (
    <div>
      <div className={`${columns} pb-3 text-base`} aria-hidden="true">
        <div className={line}>
          <span className="hidden sm:block" />
          <div className={`${weeksGrid} text-muted`}>
            {[1, 2, 3, 4].map((week) => (
              <span key={week}>Week {week}</span>
            ))}
          </div>
        </div>
      </div>
      <ul className="divide-y divide-rule border-y border-rule">
        {groups.map(({ treatment, segments }) => (
          <li key={treatment} className={`${columns} py-5 lg:items-center`}>
            <ul className="space-y-4">
              {segments.map(({ name, days }) => {
                const weeks = days.split(' ');
                const watched = days.replace(/[0 ]/g, '').length;
                return (
                  <li key={name} className={line}>
                    <span className="font-serif text-subheading">{name}</span>
                    <span className="sr-only">Watched on {watched} of 28 days.</span>
                    <div className={weeksGrid} aria-hidden="true">
                      {weeks.map((week, i) => (
                        <div key={i} className="grid grid-cols-7">
                          {[...week].map((amount, day) => (
                            <span key={day} className="flex h-4 items-center justify-center">
                              <span className={`aspect-square rounded-full ${sizes[Number(amount)]}`} />
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
            <p>{treatment}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
