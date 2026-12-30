interface RowsProps {
  rows: { term: string; detail: string }[];
}

/** Short term on the left, explanation on the right, with a rule between rows. */
export function Rows({ rows }: RowsProps) {
  return (
    <dl className="divide-y divide-rule border-y border-rule">
      {rows.map(({ term, detail }) => (
        <div key={term} className="grid gap-1 py-5 sm:grid-cols-[2fr_3fr] sm:gap-8">
          <dt className="font-serif text-subheading">{term}</dt>
          <dd>{detail}</dd>
        </div>
      ))}
    </dl>
  );
}
