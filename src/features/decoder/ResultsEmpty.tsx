export function ResultsEmpty() {
  return (
    <div className="rounded-2xl border border-dashed border-border bg-transparent p-7 text-left sm:p-8">
      <p className="font-serif text-lg leading-snug text-foreground">
        Ready when you are. Pick a quick sample above or drop in a label to see:
      </p>
      <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
        <li>&bull; Plain-English roles (why each ingredient is there)</li>
        <li>&bull; Profile watch-outs tailored to your Check for filter</li>
        <li>&bull; No fear-mongering&mdash;just what current science says</li>
      </ul>
    </div>
  );
}
