import {
  UploadSimple,
  Sliders,
  DownloadSimple,
} from "@phosphor-icons/react/dist/ssr";

const steps = [
  {
    icon: UploadSimple,
    title: "Drop your image",
    description:
      "Drag and drop or click to upload any JPG, PNG, or WebP file. No size limit.",
  },
  {
    icon: Sliders,
    title: "Pick your grid",
    description:
      "Select 3x1 for panoramas, 3x3 for profile grids, or any layout that fits your feed plan.",
  },
  {
    icon: DownloadSimple,
    title: "Download and post",
    description:
      "Grab the ZIP, extract, and upload to Instagram in order. The tiles are numbered for you.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full bg-surface/50">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <h2 className="mb-4 text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
          Three steps. That is it.
        </h2>
        <p className="mb-12 max-w-[50ch] text-base leading-relaxed text-text-secondary md:mb-16">
          No sign-up required. Your first split takes under a minute.
        </p>

        {/* Vertical stacked steps with large icon blocks */}
        <div className="flex flex-col gap-6 md:gap-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.title}
                className="group grid grid-cols-1 items-center gap-6 rounded-2xl border border-border-subtle bg-background p-6 md:grid-cols-[80px_1fr] md:gap-8 md:p-8"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-muted md:h-20 md:w-20">
                  <Icon
                    size={28}
                    weight="duotone"
                    className="text-accent md:h-8 md:w-8"
                  />
                </div>
                <div>
                  <h3 className="mb-1 text-lg font-medium text-text-primary">
                    {step.title}
                  </h3>
                  <p className="max-w-[50ch] text-sm leading-relaxed text-text-secondary">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
