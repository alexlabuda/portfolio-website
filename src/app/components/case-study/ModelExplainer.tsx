'use client';

import { useId, useState } from 'react';

// A made-up example of how a media mix model turns ad spend into leads. Always show it in a
// Figure whose caption says "Simulated, not client data."

const DAYS = 56;
const spendByDay: Record<number, number> = {
  2: 0.6, 9: 1, 16: 0.5, 17: 0.4, 24: 1, 25: 0.6, 33: 0.7, 40: 1, 41: 0.8, 42: 0.6,
};
const spend = Array.from({ length: DAYS }, (_, day) => spendByDay[day] ?? 0);

/** Top of the advertising scale. Fixed, so moving a slider never rescales the charts. */
const MAX_EFFECT = 2.2;

/** Today's ads plus a share of yesterday's effect (geometric adstock). */
function carryOver(carryover: number) {
  let effect = 0;
  return spend.map((today) => (effect = today + carryover * effect));
}

/** Share of the most leads possible. Every curve starts and ends at the same points. */
function leadsFrom(effect: number, bend: number) {
  return (1 - Math.exp(-bend * effect)) / (1 - Math.exp(-bend * MAX_EFFECT));
}

const chart = 'block w-full overflow-visible border-b border-ink';

interface SliderProps {
  label: string;
  low: string;
  high: string;
  value: number;
  max: number;
  /** What the current setting means, in a sentence. */
  meaning: string;
  onChange: (value: number) => void;
}

function Slider({ label, low, high, value, max, meaning, onChange }: SliderProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={max}
        step={5}
        value={value}
        aria-valuetext={meaning}
        onChange={(event) => onChange(Number(event.target.value))}
        className="mt-1 block h-8 w-full cursor-pointer accent-ink"
      />
      <div className="flex justify-between text-base text-muted" aria-hidden="true">
        <span>{low}</span>
        <span>{high}</span>
      </div>
      <p className="mt-2 text-base">{meaning}</p>
    </div>
  );
}

/** Two sliders that show carryover and diminishing returns at work on the same ad spend. */
export function ModelExplainer() {
  const [carryover, setCarryover] = useState(60);
  const [saturation, setSaturation] = useState(45);

  const effects = carryOver(carryover / 100);
  const bend = 0.1 + (saturation / 100) * 2.4;
  const leads = effects.map((effect) => leadsFrom(effect, bend));

  const halfLife = Math.log(0.5) / Math.log(carryover / 100);
  const carryoverMeaning =
    carryover === 0
      ? 'An ad only works on the day it runs.'
      : `An ad loses half its effect in ${halfLife.toFixed(1)} days.`;
  const firstHalf = Math.round(leadsFrom(MAX_EFFECT / 2, bend) * 100);
  const saturationMeaning = `The first half of the advertising brings in ${firstHalf}% of the leads.`;

  const y = (share: number) => 100 - share * 100;
  const leadsLine = leads.map((value, day) => `${day + 0.5},${y(value).toFixed(2)}`).join(' ');
  const curve = Array.from({ length: 49 }, (_, i) => (i / 48) * MAX_EFFECT)
    .map((effect) => `${((effect / MAX_EFFECT) * 100).toFixed(2)},${y(leadsFrom(effect, bend)).toFixed(2)}`)
    .join(' ');

  return (
    <div className="grid gap-x-12 gap-y-8 md:grid-cols-[3fr_2fr]">
      <div className="grid gap-6 sm:grid-cols-2 md:order-2 md:grid-cols-1 md:gap-5">
        <Slider
          label="Carryover"
          low="None"
          high="Long"
          value={carryover}
          max={80}
          meaning={carryoverMeaning}
          onChange={setCarryover}
        />
        <Slider
          label="Diminishing returns"
          low="Slight"
          high="Strong"
          value={saturation}
          max={100}
          meaning={saturationMeaning}
          onChange={setSaturation}
        />
      </div>

      <div className="flex flex-col md:order-1">
        <p className="font-semibold">Advertising at work each day</p>
        <p className="mb-4 flex flex-wrap gap-x-5 text-base text-muted">
          <span>
            <span className="mr-2 inline-block h-3 w-3 bg-accent-600" aria-hidden="true" />
            Bought that day
          </span>
          <span>
            <span className="mr-2 inline-block h-3 w-3 bg-accent-300" aria-hidden="true" />
            Carried over
          </span>
        </p>
        <svg
          viewBox={`0 0 ${DAYS} 100`}
          preserveAspectRatio="none"
          className={`${chart} h-40 md:mt-auto md:h-56`}
          role="img"
          aria-label={`Bars for ${DAYS} days. Ads run in short bursts, and part of their effect carries into the days after.`}
        >
          {effects.map((effect, day) => {
            const total = (effect / MAX_EFFECT) * 100;
            const bought = (spend[day] / MAX_EFFECT) * 100;
            return (
              <g key={day}>
                <rect x={day + 0.1} width={0.8} y={(100 - total).toFixed(2)} height={(total - bought).toFixed(2)} className="fill-accent-300" />
                <rect x={day + 0.1} width={0.8} y={(100 - bought).toFixed(2)} height={bought.toFixed(2)} className="fill-accent-600" />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="md:order-3">
        <p className="mb-4 font-semibold">Leads that result each day</p>
        <svg
          viewBox={`0 0 ${DAYS} 100`}
          preserveAspectRatio="none"
          className={`${chart} h-40`}
          role="img"
          aria-label="Line of leads for the same days. It jumps when ads run, then falls as their effect fades."
        >
          <polygon points={`0.5,100 ${leadsLine} ${DAYS - 0.5},100`} className="fill-primary-100" />
          <polyline points={leadsLine} fill="none" strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-primary-600" />
        </svg>
        <p className="mt-2 flex justify-between text-base text-muted" aria-hidden="true">
          <span>Day 1</span>
          <span>Day {DAYS}</span>
        </p>
      </div>

      <div className="md:order-4">
        <p className="mb-4 font-semibold">Leads for each level of advertising</p>
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className={`${chart} h-40`}
          role="img"
          aria-label="Curve of leads against advertising. It climbs quickly at first and flattens as advertising increases. A dot marks each day."
        >
          <polyline points={curve} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" className="stroke-primary-300" />
          {/* Zero-length lines with round ends stay circular when the chart stretches. */}
          {effects.map((effect, day) => {
            const point = `M${((effect / MAX_EFFECT) * 100).toFixed(2)} ${y(leads[day]).toFixed(2)}h0`;
            return <path key={day} d={point} strokeWidth="9" strokeLinecap="round" vectorEffect="non-scaling-stroke" className="stroke-primary-600" />;
          })}
        </svg>
        <p className="mt-2 flex justify-between text-base text-muted" aria-hidden="true">
          <span>None</span>
          <span>Most advertising</span>
        </p>
      </div>
    </div>
  );
}
