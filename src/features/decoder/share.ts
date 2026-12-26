import {
  CHECK_FOR_LABELS,
  PRODUCT_TYPE_LABELS,
  type DecodeResult,
  type HealthCategory,
} from "./schema";
import { getFrequencyGuide } from "./suitability";

const CATEGORY_TEXT: Record<HealthCategory, string> = {
  safe: "Generally safe",
  moderate: "Mostly fine",
  caution: "Use with care",
  avoid: "Consider avoiding",
};

export function formatShareSummary(data: DecodeResult): string {
  const productLabel = PRODUCT_TYPE_LABELS[data.mode_used.product_type];
  const checkFor = data.mode_used.check_for ?? "general";
  const checkForLabel = CHECK_FOR_LABELS[checkFor];
  const score = Math.max(0, Math.min(100, Math.round(data.health_meter.score)));
  const categoryLabel = CATEGORY_TEXT[data.health_meter.category];
  const frequency = getFrequencyGuide(score, data.mode_used.product_type);

  const lines: string[] = [`*IngreDecode — ${productLabel} Breakdown*`];

  if (checkFor !== "general") {
    lines.push(`Checked for: ${checkForLabel}`);
  }

  lines.push(`Health Meter: *${score}/100* (${categoryLabel})`);
  lines.push(`How often: ${frequency.emoji} ${frequency.label}`);

  if (data.mode_used.product_type === "food" && data.ingredients.length > 0) {
    const common = data.ingredients.filter(
      (i) => i.kitchen_familiarity === "common_kitchen",
    ).length;
    const stars = Math.round((common / data.ingredients.length) * 5);
    lines.push(
      `Grandma Understandability: ${stars}/5 stars (${common} of ${data.ingredients.length} common kitchen ingredients)`,
    );
  }

  lines.push("", `*Bottom Line*`, data.overall_summary);

  if (data.buying_recommendation) {
    lines.push("", `*If I were buying this…*`, data.buying_recommendation);
  }

  const worthNoting =
    data.worth_noting.length > 0
      ? data.worth_noting.map((w) => (w.reason ? `• ${w.name}: ${w.reason}` : `• ${w.name}`))
      : data.flagged_ingredients.map((item) => `• ${item}`);

  lines.push(
    "",
    `*Worth Noting*`,
    worthNoting.length > 0 ? worthNoting.join("\n") : "None found",
  );

  if (data.science_check) {
    lines.push("", `*Science Check*`, data.science_check);
  }

  lines.push("", "— Decoded with IngreDecode");
  return lines.join("\n");
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
