import { ShieldCheck } from "lucide-react";

type Props = {
  text: string;
};

export function ScienceCheck({ text }: Props) {
  if (!text.trim()) return null;

  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-secondary/50 p-6 shadow-[var(--shadow-quiet)]">
      <div className="flex items-center gap-2">
        <ShieldCheck className="h-4 w-4 text-primary" aria-hidden />
        <span className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
          4. Science Check
        </span>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-foreground sm:text-base">
        {text}
      </p>
    </div>
  );
}
