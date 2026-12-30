// Drawings that explain a modeling idea. The shapes are made up, so always show them in a
// Figure whose caption says "Illustration, not client data."

const label = 'fill-muted text-[15px]';

/** One ad's effect, fading over time (adstock). */
export function CarryoverChart() {
  const decay = 0.62;
  const bars = Array.from({ length: 7 }, (_, i) => decay ** i);
  return (
    <svg viewBox="0 0 400 220" className="w-full" role="img" aria-label="Bars showing the effect of one ad: strongest when it runs, then smaller in each later period">
      {bars.map((value, i) => (
        <rect
          key={i}
          x={8 + i * 56}
          y={188 - value * 170}
          width={42}
          height={value * 170}
          className={i === 0 ? 'fill-primary-600' : 'fill-accent-500'}
        />
      ))}
      <line x1="0" x2="400" y1="188.5" y2="188.5" className="stroke-ink" />
      <text x="8" y="212" className={label}>Ad runs</text>
      <text x="392" y="212" textAnchor="end" className={label}>Later</text>
      <text x="136" y="70" className={label}>Carryover from the same ad</text>
    </svg>
  );
}

/** Leads gained as spend rises, with diminishing returns (saturation). */
export function SaturationChart() {
  const leads = (spend: number) => 1 - Math.exp(-3.4 * spend);
  const x = (spend: number) => 8 + spend * 384;
  const y = (value: number) => 188 - value * 165;
  const curve = Array.from({ length: 41 }, (_, i) => i / 40)
    .map((spend) => `${x(spend).toFixed(1)},${y(leads(spend)).toFixed(1)}`)
    .join(' ');
  return (
    <svg viewBox="0 0 400 220" className="w-full" role="img" aria-label="Curve of leads against spend: it climbs steeply at first, then flattens as spend rises">
      <polyline points={curve} fill="none" strokeWidth="4" className="stroke-primary-600" />
      <line x1="0" x2="400" y1="188.5" y2="188.5" className="stroke-ink" />
      <text x="96" y="130" className={label}>Early spend adds the most</text>
      <text x="392" y="60" textAnchor="end" className={label}>Later spend adds little</text>
      <text x="8" y="14" className={label}>Leads</text>
      <text x="392" y="212" textAnchor="end" className={label}>Spend</text>
    </svg>
  );
}
