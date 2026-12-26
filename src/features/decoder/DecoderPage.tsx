import { useEffect, useRef } from "react";
import { Hero } from "./Hero";
import { InputCard } from "./InputCard";
import { ResultsRegion } from "./ResultsRegion";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { useDecoder } from "./useDecoder";

export function DecoderPage() {
  const {
    input,
    setInput,
    image,
    setImage,
    toggles,
    setToggles,
    state,
    submit,
    retry,
  } = useDecoder();

  const resultsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (state.kind === "loading") {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [state.kind]);

  return (
    <div className="min-h-dvh bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <section className="mx-auto w-full max-w-3xl px-6">
          <InputCard
            input={input}
            onInput={setInput}
            image={image}
            onImage={setImage}
            toggles={toggles}
            onToggles={setToggles}
            onSubmit={submit}
            isLoading={state.kind === "loading"}
          />
          <ResultsRegion
            sectionRef={resultsRef}
            state={state}
            onRetry={retry}
          />
        </section>
        <SiteFooter />
      </main>
    </div>
  );
}
