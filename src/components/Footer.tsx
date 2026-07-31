import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-border-subtle">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent">
            <svg
              width="12"
              height="12"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="1" y="1" width="4" height="4" rx="0.5" fill="#09090b" />
              <rect x="6" y="1" width="4" height="4" rx="0.5" fill="#09090b" />
              <rect
                x="11"
                y="1"
                width="4"
                height="4"
                rx="0.5"
                fill="#09090b"
              />
              <rect x="1" y="6" width="4" height="4" rx="0.5" fill="#09090b" />
              <rect x="6" y="6" width="4" height="4" rx="0.5" fill="#09090b" />
              <rect
                x="11"
                y="6"
                width="4"
                height="4"
                rx="0.5"
                fill="#09090b"
              />
              <rect
                x="1"
                y="11"
                width="4"
                height="4"
                rx="0.5"
                fill="#09090b"
              />
              <rect
                x="6"
                y="11"
                width="4"
                height="4"
                rx="0.5"
                fill="#09090b"
              />
              <rect
                x="11"
                y="11"
                width="4"
                height="4"
                rx="0.5"
                fill="#09090b"
              />
            </svg>
          </div>
          <span className="text-sm font-semibold text-text-primary">
            GridSnap
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link
            href="#features"
            className="text-sm text-text-muted transition-colors hover:text-text-secondary"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="text-sm text-text-muted transition-colors hover:text-text-secondary"
          >
            How it works
          </Link>
          <Link
            href="#faq"
            className="text-sm text-text-muted transition-colors hover:text-text-secondary"
          >
            FAQ
          </Link>
        </div>

        {/* Copyright */}
        <p className="text-sm text-text-muted">
          2026 GridSnap. Free and open source.
        </p>
      </div>
    </footer>
  );
}
