import Image from "next/image";
import {
  GridFour,
  Lightning,
  FileZip,
  Crop,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";

interface FeatureItem {
  icon: Icon;
  title: string;
  description: string;
  span: string;
  image?: string;
  bg?: string;
}

const features: FeatureItem[] = [
  {
    icon: GridFour,
    title: "Flexible grid layouts",
    description:
      "Choose from 3x1, 2x2, 3x3, or 3x4 grids. Preview your split before downloading.",
    span: "md:col-span-2 md:row-span-2",
    image: "/images/feature-grid-options.png",
  },
  {
    icon: Lightning,
    title: "Processed locally",
    description:
      "Images never leave your browser. No upload wait, no server queue, no privacy worry.",
    span: "md:col-span-1",
    bg: "bg-accent-muted",
  },
  {
    icon: Crop,
    title: "Pixel-perfect output",
    description: "No compression, no quality loss. Every tile matches the original resolution.",
    span: "md:col-span-1",
    bg: "bg-surface-elevated",
  },
  {
    icon: FileZip,
    title: "One-click ZIP download",
    description:
      "All tiles packaged into a single ZIP. Numbered in posting order so nothing gets mixed up.",
    span: "md:col-span-2",
    bg: "bg-gradient-to-br from-surface to-surface-elevated",
  },
];

export function Features() {
  return (
    <section id="features" className="w-full">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <h2 className="mb-4 text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
          Everything you need, nothing you do not
        </h2>
        <p className="mb-12 max-w-[52ch] text-base leading-relaxed text-text-secondary md:mb-16">
          A focused tool that does one thing well. No account, no subscription,
          no learning curve.
        </p>

        {/* Bento Grid - 4 items, 4 cells, asymmetric */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative overflow-hidden rounded-2xl border border-border-subtle p-6 ${feature.span} ${feature.bg ?? ""} ${feature.image ? "min-h-[320px] md:min-h-0" : ""}`}
              >
                {feature.image ? (
                  <>
                    <div className="relative z-10 mb-4">
                      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-muted">
                        <Icon size={20} weight="duotone" className="text-accent" />
                      </div>
                      <h3 className="mb-1 text-lg font-medium text-text-primary">
                        {feature.title}
                      </h3>
                      <p className="max-w-[40ch] text-sm leading-relaxed text-text-secondary">
                        {feature.description}
                      </p>
                    </div>
                    <div className="absolute right-0 bottom-0 left-0 h-[55%] md:top-[45%] md:h-auto">
                      <Image
                        src={feature.image}
                        alt={feature.title}
                        fill
                        className="rounded-t-xl border-t border-l border-border-subtle object-cover object-top md:rounded-tl-xl"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </>
                ) : (
                  <div className="flex h-full flex-col justify-between">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-muted">
                      <Icon size={20} weight="duotone" className="text-accent" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-lg font-medium text-text-primary">
                        {feature.title}
                      </h3>
                      <p className="max-w-[40ch] text-sm leading-relaxed text-text-secondary">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
