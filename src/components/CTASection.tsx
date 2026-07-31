import Link from "next/link";

export function CTASection() {
  return (
    <section id="cta" className="w-full">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <div className="relative overflow-hidden rounded-3xl border border-border-subtle bg-surface p-10 text-center md:p-16">
          {/* Background accent glow */}
          <div
            className="absolute inset-0 -z-10 opacity-20"
            style={{
              background:
                "radial-gradient(ellipse at 50% 100%, var(--accent) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          <h2 className="mx-auto mb-4 max-w-lg text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
            Ready to split your first image?
          </h2>
          <p className="mx-auto mb-8 max-w-md text-base leading-relaxed text-text-secondary">
            Free, fast, and private. No account needed.
          </p>
          <Link
            href="/editor"
            className="inline-flex rounded-lg bg-accent px-8 py-3.5 text-base font-medium text-background transition-colors hover:bg-accent-hover active:scale-[0.98]"
          >
            Start splitting
          </Link>
        </div>
      </div>
    </section>
  );
}
