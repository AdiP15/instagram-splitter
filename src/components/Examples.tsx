import Image from "next/image";

const examples = [
  {
    src: "/images/gallery-example.png",
    alt: "Jakarta skyline split into a 3x3 Instagram grid",
    aspect: "aspect-[4/3]",
    span: "md:col-span-2",
  },
  {
    src: "https://picsum.photos/seed/gridsnap-food/600/600",
    alt: "Food photography arranged as Instagram grid tiles",
    aspect: "aspect-square",
    span: "md:col-span-1",
  },
  {
    src: "https://picsum.photos/seed/gridsnap-travel/600/400",
    alt: "Travel landscape split into a panoramic Instagram strip",
    aspect: "aspect-[3/2]",
    span: "md:col-span-1",
  },
  {
    src: "https://picsum.photos/seed/gridsnap-architecture/600/800",
    alt: "Architecture photography arranged as tall Instagram grid",
    aspect: "aspect-[3/4]",
    span: "md:col-span-1",
  },
  {
    src: "https://picsum.photos/seed/gridsnap-nature/800/400",
    alt: "Nature panorama split for Instagram carousel posting",
    aspect: "aspect-[2/1]",
    span: "md:col-span-2",
  },
];

export function Examples() {
  return (
    <section id="examples" className="w-full">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <h2 className="mb-4 text-3xl font-semibold tracking-tight text-text-primary md:text-4xl">
          See it in action
        </h2>
        <p className="mb-12 max-w-[50ch] text-base leading-relaxed text-text-secondary md:mb-16">
          Real results from real images. Every grid stays sharp, aligned, and
          ready for your feed.
        </p>

        {/* Masonry-style gallery with mixed aspect ratios */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {examples.map((example) => (
            <div
              key={example.src}
              className={`group relative overflow-hidden rounded-2xl border border-border-subtle bg-surface ${example.span}`}
            >
              <div className={`relative w-full ${example.aspect}`}>
                <Image
                  src={example.src}
                  alt={example.alt}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  unoptimized={example.src.startsWith("https")}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
