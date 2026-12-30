import type { ReactNode } from 'react';

// An invented call. Always show it in a Figure whose caption says so.

interface Line {
  speaker: 'Agent' | 'Caller';
  text: ReactNode;
  label?: { field: string; value: string; note?: string };
}

const Phrase = ({ children }: { children: ReactNode }) => (
  <mark className="whitespace-nowrap bg-primary-100 px-0.5 text-ink">{children}</mark>
);

const lines: Line[] = [
  { speaker: 'Agent', text: 'Thanks for calling. How can I help?' },
  {
    speaker: 'Caller',
    text: (
      <>
        Hi, um, we just moved in and there&apos;s nowhere to put anything, so we&apos;re looking at a{' '}
        <Phrase>walk-in wardrobe</Phrase>.
      </>
    ),
    label: {
      field: 'Product interest',
      value: 'Walk-in closet',
      note: 'The model answered \u201cwalk-in wardrobe\u201d, which isn\u2019t an allowed label. Fuzzy matching chose the closest one.',
    },
  },
  { speaker: 'Agent', text: 'Do you know when you want to start?' },
  {
    speaker: 'Caller',
    text: (
      <>
        <Phrase>As soon as we can</Phrase>, honestly.
      </>
    ),
    label: { field: 'Purchase intent', value: 'High' },
  },
  { speaker: 'Agent', text: 'Would you like someone to come and measure?' },
  {
    speaker: 'Caller',
    text: (
      <>
        Yes please. <Phrase>Saturday morning</Phrase> works.
      </>
    ),
    label: { field: 'Appointment', value: 'Saturday morning' },
  },
];

/** A short call on the left, and the labels the pipeline takes from it on the right. */
export function CallExample() {
  return (
    <div>
      <div className="hidden grid-cols-[3fr_2fr] gap-12 pb-3 font-semibold md:grid" aria-hidden="true">
        <p>What was said</p>
        <p>What the pipeline records</p>
      </div>
      <ol className="border-t border-rule">
        {lines.map(({ speaker, text, label }, i) => (
          <li key={i} className={`grid gap-x-12 gap-y-3 md:grid-cols-[3fr_2fr] ${label ? 'border-b border-rule pb-5 pt-2' : 'pt-5'}`}>
            <p className="grid grid-cols-[4.5rem_1fr]">
              <span className="text-muted">{speaker}</span>
              <span>{text}</span>
            </p>
            {label && (
              <div className="ml-[4.5rem] border-l-4 border-primary-600 pl-4 md:ml-0">
                <p className="text-base text-muted">{label.field}</p>
                <p className="font-serif text-subheading">{label.value}</p>
                {label.note && <p className="mt-1 text-base text-muted">{label.note}</p>}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
