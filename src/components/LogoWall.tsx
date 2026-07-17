import Image from "next/image";

const logos = [
  {
    name: "Vercel",
    src: "https://cdn.simpleicons.org/vercel/a1a1aa",
    width: 100,
    height: 24,
  },
  {
    name: "Figma",
    src: "https://cdn.simpleicons.org/figma/a1a1aa",
    width: 20,
    height: 24,
  },
  {
    name: "Notion",
    src: "https://cdn.simpleicons.org/notion/a1a1aa",
    width: 24,
    height: 24,
  },
  {
    name: "Slack",
    src: "https://cdn.simpleicons.org/slack/a1a1aa",
    width: 24,
    height: 24,
  },
  {
    name: "Linear",
    src: "https://cdn.simpleicons.org/linear/a1a1aa",
    width: 24,
    height: 24,
  },
];

export function LogoWall() {
  return (
    <section className="w-full border-y border-border-subtle bg-surface/40">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-8 px-6 py-12 md:py-14">
        <p className="text-sm text-text-muted">
          Trusted by social media teams everywhere
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60 md:gap-x-16">
          {logos.map((logo) => (
            <Image
              key={logo.name}
              src={logo.src}
              alt={logo.name}
              width={logo.width}
              height={logo.height}
              className="h-6 w-auto grayscale"
              unoptimized
            />
          ))}
        </div>
      </div>
    </section>
  );
}
