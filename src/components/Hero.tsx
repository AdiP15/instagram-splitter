import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 pt-16 pb-20 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-16 md:pt-20 md:pb-28 lg:pt-24">
        {/* Text Column */}
        <div className="flex flex-col items-start gap-6">
          <h1 className="text-4xl font-semibold leading-[1.1] tracking-tighter text-text-primary md:text-5xl lg:text-6xl">
            Split any image into a perfect Instagram grid
          </h1>
          <p className="max-w-[48ch] text-base leading-relaxed text-text-secondary lg:text-lg">
            Upload your photo, pick a grid layout, and download tiles ready to
            post. Takes seconds, not hours.
          </p>
          <div className="flex items-center gap-4 pt-2">
            <Link
              href="#cta"
              className="inline-flex rounded-lg bg-accent px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent-hover active:scale-[0.98]"
            >
              Start splitting
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex rounded-lg border border-border px-6 py-3 text-sm font-medium text-text-secondary transition-colors hover:border-text-muted hover:text-text-primary active:scale-[0.98]"
            >
              See how it works
            </Link>
          </div>
        </div>

        {/* Image Column */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface">
          <Image
            src="/images/hero-product.png"
            alt="GridSnap interface showing a landscape photo being split into a 3x3 Instagram grid"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 55vw"
          />
        </div>
      </div>
    </section>
  );
}
