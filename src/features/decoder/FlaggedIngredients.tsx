import { AlertCircle, CheckCircle2 } from "lucide-react";
import { CHECK_FOR_LABELS, type CheckFor, type DecodeResult } from "./schema";

type Props = {
  items: string[];
  worthNoting?: DecodeResult["worth_noting"];
  checkFor?: CheckFor;
};

export function FlaggedIngredients({
  items,
  worthNoting = [],
  checkFor = "general",
}: Props) {
  const entries =
    worthNoting.length > 0
      ? worthNoting
      : items.map((name) => ({ name, reason: "" }));

  const subtitle =
    checkFor !== "general" ? ` · ${CHECK_FOR_LABELS[checkFor]}` : "";

  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
      <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
        2. Worth Noting{subtitle}
      </span>

      {entries.length === 0 ? (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-tint-safe-border bg-tint-safe-bg px-4 py-3 text-sm text-tint-safe-fg">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden />
          <span>None found — no ingredients stand out as high-risk for this profile.</span>
        </div>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {entries.map((entry, idx) => (
            <li
              key={`${entry.name}-${idx}`}
              className="flex items-start gap-2.5 rounded-xl border border-tint-caution-border bg-tint-caution-bg px-3.5 py-2.5 text-sm text-tint-caution-fg"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <div className="min-w-0">
                <span className="font-medium text-foreground">{entry.name}</span>
                {entry.reason ? (
                  <p className="mt-0.5 text-xs leading-relaxed text-tint-caution-fg">
                    {entry.reason}
                  </p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
