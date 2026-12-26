import type { DecodeResult } from "./schema";

type Props = {
  groups: DecodeResult["what_the_rest_does"];
};

export function FunctionalGroups({ groups }: Props) {
  if (!groups.length) return null;

  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
      <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        3. What the Rest Does
      </span>
      <ul className="mt-3 divide-y divide-border/70">
        {groups.map((group, idx) => (
          <li key={`${group.role}-${idx}`} className="py-3 first:pt-1 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-serif text-lg text-foreground">{group.role}</span>
              {group.ingredients.length > 0 ? (
                <span className="text-xs text-muted-foreground">
                  {group.ingredients.join(", ")}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {group.summary}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
