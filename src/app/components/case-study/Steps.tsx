interface StepsProps {
  steps: { title: string; detail?: string }[];
}

/** A pipeline as numbered steps: stacked on phones, side by side on wider screens. */
export function Steps({ steps }: StepsProps) {
  const columns = steps.length % 3 === 0 ? 'md:grid-cols-3' : 'md:grid-cols-4';
  return (
    <ol className={`grid gap-x-6 gap-y-5 ${columns}`}>
      {steps.map(({ title, detail }, i) => (
        <li key={title} className="flex gap-4 border-t border-rule pt-3 md:block">
          <span className="font-serif text-subheading text-primary-600 lining-nums" aria-hidden="true">
            {i + 1}
          </span>
          <div>
            <p className="font-semibold leading-snug">{title}</p>
            {detail && <p className="mt-1 text-base text-muted">{detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
