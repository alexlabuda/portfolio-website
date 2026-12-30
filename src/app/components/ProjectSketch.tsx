import { leads, spend } from '@/app/components/MediaMixResults';
import { viewing } from '@/app/components/case-study/ViewingPatterns';
import type { Project } from '@/app/utils/projects';

// Small wordless versions of each case study's main figure, on a 240 by 120 canvas.

function Results() {
  const changes = [...spend, leads].map(({ change }) => change);
  const lowest = Math.min(0, ...changes);
  const scale = 240 / (Math.max(0, ...changes) - lowest);
  const bar = (change: number) => ({ x: (Math.min(0, change) - lowest) * scale, width: Math.abs(change) * scale });
  return (
    <>
      {spend.map(({ label, change }, i) => (
        <rect key={label} {...bar(change)} y={6 + i * 22} height="12" className="fill-accent-500" />
      ))}
      <rect {...bar(leads.change)} y="60" height="54" className="fill-primary-600" />
      <line x1={-lowest * scale} x2={-lowest * scale} y1="0" y2="120" className="stroke-ink" />
    </>
  );
}

/** Lines of speech with one highlighted phrase each, and the label it produces. */
function Call() {
  const lines = [
    { before: 78, phrase: 46, label: 44 },
    { before: 12, phrase: 58, label: 26 },
    { before: 46, phrase: 50, label: 50 },
  ];
  return (
    <>
      {lines.map(({ before, phrase, label }, i) => (
        <g key={i} transform={`translate(0 ${i * 43})`}>
          <rect y="4" width="96" height="6" className="fill-rule" />
          <rect y="20" width={before} height="6" className="fill-rule" />
          <rect x={before + 4} y="16" width={phrase} height="14" className="fill-primary-200" />
          <rect x="168" y="4" width="4" height="26" className="fill-primary-600" />
          <rect x="182" y="14" width={label} height="7" className="fill-ink" />
        </g>
      ))}
    </>
  );
}

/** The first two simulated weeks for each segment. */
function Viewing() {
  const radius = [1.5, 3, 4.75, 6.75];
  return (
    <>
      {viewing.map(({ name, days }, row) =>
        [...days.replace(/ /g, '').slice(0, 14)].map((amount, day) => (
          <circle
            key={`${name}${day}`}
            cx={8 + day * 16.6 + (day > 6 ? 8 : 0)}
            cy={12 + row * 24}
            r={radius[Number(amount)]}
            className={amount === '0' ? 'fill-muted opacity-50' : 'fill-primary-600'}
          />
        ))
      )}
    </>
  );
}

const sketches = { results: Results, call: Call, viewing: Viewing };

/** Decorative, so hidden from screen readers: the text beside it says what the project is. */
export function ProjectSketch({ sketch }: { sketch: Project['sketch'] }) {
  const Drawing = sketches[sketch];
  return (
    <svg viewBox="0 0 240 120" className="w-full max-w-[15rem]" aria-hidden="true">
      <Drawing />
    </svg>
  );
}
