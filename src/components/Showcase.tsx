import Image from "next/image";

export function Showcase() {
  return (
    <section className="w-full">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <div className="text-center mb-12 md:mb-16">
          <p className="mb-4 text-sm font-medium uppercase tracking-wider text-accent">
            The result
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
            From one image to a flawless feed
          </h2>
        </div>
        <div className="relative mx-auto max-w-4xl">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface">
            <Image
              src="/images/showcase-result.png"
              alt="Instagram feed showing a panoramic beach image perfectly split across three grid posts"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
          {/* Subtle glow behind the image */}
          <div
            className="absolute -inset-4 -z-10 rounded-3xl opacity-30 blur-3xl"
            style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
