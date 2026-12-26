import { GrandmaTest } from "./GrandmaTest";
import { OverallSummary } from "./OverallSummary";
import { HealthMeter } from "./HealthMeter";
import { FlaggedIngredients } from "./FlaggedIngredients";
import { FunctionalGroups } from "./FunctionalGroups";
import { ScienceCheck } from "./ScienceCheck";
import { IngredientList } from "./IngredientList";
import { PlainLanguageExplanation } from "./PlainLanguageExplanation";
import { ShareActions } from "./ShareActions";
import type { DecodeResult } from "./schema";

type Props = { data: DecodeResult };

function Reveal({
  delay,
  children,
}: {
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="motion-safe:animate-fade-in"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "both" }}
    >
      {children}
    </div>
  );
}

export function ResultsView({ data }: Props) {
  const productType = data.mode_used.product_type;
  const checkFor = data.mode_used.check_for ?? "general";
  const isFood = productType === "food";

  // Combine worth_noting names and flagged_ingredients so cards always reflect watch-outs accurately.
  const allFlagged = Array.from(
    new Set([
      ...data.flagged_ingredients,
      ...data.worth_noting.map((w) => w.name),
    ]),
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <Reveal delay={0}>
        <OverallSummary
          summary={data.overall_summary}
          recommendation={data.buying_recommendation}
          checkFor={checkFor}
          productType={productType}
        />
      </Reveal>
      <Reveal delay={60}>
        <HealthMeter
          score={data.health_meter.score}
          category={data.health_meter.category}
          productType={productType}
        />
      </Reveal>
      {isFood ? (
        <Reveal delay={100}>
          <GrandmaTest items={data.ingredients} />
        </Reveal>
      ) : null}
      <Reveal delay={140}>
        <FlaggedIngredients
          items={data.flagged_ingredients}
          worthNoting={data.worth_noting}
          checkFor={checkFor}
        />
      </Reveal>
      {data.what_the_rest_does.length > 0 ? (
        <Reveal delay={180}>
          <FunctionalGroups groups={data.what_the_rest_does} />
        </Reveal>
      ) : null}
      {data.science_check ? (
        <Reveal delay={220}>
          <ScienceCheck text={data.science_check} />
        </Reveal>
      ) : null}
      <Reveal delay={260}>
        <IngredientList
          items={data.ingredients}
          flaggedIngredients={allFlagged}
        />
      </Reveal>
      {data.plain_language_explanation ? (
        <Reveal delay={300}>
          <PlainLanguageExplanation
            text={data.plain_language_explanation}
            productType={productType}
          />
        </Reveal>
      ) : null}
      {data.extracted_text ? (
        <Reveal delay={340}>
          <details className="rounded-[var(--radius-card)] border border-border bg-secondary/40 px-5 py-4 text-sm text-muted-foreground">
            <summary className="cursor-pointer font-medium text-foreground">
              Text read from your photo
            </summary>
            <p className="mt-2.5 whitespace-pre-line leading-relaxed">
              {data.extracted_text}
            </p>
          </details>
        </Reveal>
      ) : null}
      <Reveal delay={380}>
        <ShareActions data={data} />
      </Reveal>
    </div>
  );
}
