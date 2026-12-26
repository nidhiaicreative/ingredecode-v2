import { CHECK_FOR_LABELS, PRODUCT_TYPE_LABELS, type CheckFor, type ProductType } from "./schema";

type Props = {
  summary: string;
  recommendation?: string;
  checkFor?: CheckFor;
  productType?: ProductType;
};

export function OverallSummary({
  summary,
  recommendation,
  checkFor = "general",
  productType,
}: Props) {
  const showContextBadge = checkFor !== "general";

  return (
    <div className="relative overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
      <div className="absolute inset-x-0 top-0 h-0.5 bg-primary/40" aria-hidden />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {productType ? (
          <span className="inline-flex items-center rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs font-medium text-foreground">
            {PRODUCT_TYPE_LABELS[productType]}
          </span>
        ) : null}
        {showContextBadge ? (
          <span className="inline-flex items-center rounded-full border border-primary/25 bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            Checked for: {CHECK_FOR_LABELS[checkFor]}
          </span>
        ) : null}
      </div>
      <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        1. Bottom Line
      </span>
      <p className="mt-2.5 font-serif text-2xl leading-snug text-foreground sm:text-[1.75rem]">
        {summary}
      </p>
      {recommendation ? (
        <div className="mt-5 border-t border-border/70 pt-4">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
            If I were buying this…
          </span>
          <p className="mt-1.5 font-serif text-lg leading-snug text-foreground">
            {recommendation}
          </p>
        </div>
      ) : null}
    </div>
  );
}
