import Link from "next/link";
import { List } from "@phosphor-icons/react/dist/ssr";

export function Nav() {
  return (
    <nav className="sticky top-0 z-40 w-full border-b border-border-subtle bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent">
            <svg
              width="16"
              height="16"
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
          <span className="text-lg font-semibold tracking-tight text-text-primary">
            GridSnap
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            How it works
          </Link>
          <Link
            href="#examples"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            Examples
          </Link>
          <Link
            href="#faq"
            className="text-sm text-text-secondary transition-colors hover:text-text-primary"
          >
            FAQ
          </Link>
        </div>

        {/* CTA */}
        <div className="flex items-center gap-4">
          <Link
            href="/editor"
            className="hidden rounded-lg bg-accent px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent-hover active:scale-[0.98] sm:inline-flex"
          >
            Start splitting
          </Link>
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface hover:text-text-primary md:hidden"
            aria-label="Open menu"
          >
            <List size={20} weight="bold" />
          </button>
        </div>
      </div>
    </nav>
  );
}
