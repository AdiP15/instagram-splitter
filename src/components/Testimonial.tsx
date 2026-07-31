export function Testimonial() {
  return (
    <section className="w-full bg-surface/50">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <blockquote>
            <p className="text-xl font-medium leading-relaxed text-text-primary md:text-2xl md:leading-relaxed">
              &ldquo;We used to spend 20 minutes in Photoshop splitting carousel
              images. Now we do it in 10 seconds flat.&rdquo;
            </p>
          </blockquote>
          <div className="mt-8 flex flex-col items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://picsum.photos/seed/raka-profile/96/96"
              alt="Raka Purnomo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-medium text-text-primary">
                Raka Purnomo
              </p>
              <p className="text-sm text-text-muted">
                Social Media Lead, Ministry of Tourism
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
