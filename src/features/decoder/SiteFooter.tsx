export function SiteFooter() {
  return (
    <footer
      id="about"
      className="mx-auto mt-24 w-full max-w-3xl border-t border-border px-6 py-10 text-sm text-muted-foreground"
    >
      <p className="mb-3 font-serif text-lg text-foreground">
        A quiet tool for informed choices.
      </p>
      <p className="leading-relaxed">
        IngreDecode was built by Nidhi Singh, PhD (Molecular Biology), who
        believes label literacy shouldn&rsquo;t require a chemistry degree.
        Explanations are educational and not a substitute for medical, dietary,
        or dermatological advice. When in doubt, ask a qualified professional.
      </p>
      <p className="mt-6 text-xs">&copy; {new Date().getFullYear()} IngreDecode</p>
      <p className="mt-2 text-center text-xs text-muted-foreground/70">
        <a
          href="https://github.com/nidhiaicreative"
          target="_blank"
          rel="noopener noreferrer"
          className="underline decoration-border underline-offset-4 transition-colors hover:text-foreground hover:decoration-primary"
        >
          GitHub
        </a>{" "}
        &bull; Built by Nidhi Singh, PhD (Molecular Biology) &bull; Powered by Gemini Vision
      </p>
    </footer>
  );
}
