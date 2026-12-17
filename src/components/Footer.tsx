import { Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-sage-border bg-canvas py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-botanical text-white">
            <Leaf className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-charcoal">
              FreshSense — Computational Chemistry Project by Muhidha Muthukumar
              (USN: 26BTRCN110)
            </p>
            <p className="mt-0.5 text-xs text-charcoal-subtle">
              Note: Not a food safety confirmation. Follow Food Safety Guidelines.
            </p>
          </div>
        </div>

        <a
          href="#simulator"
          className="text-xs font-semibold text-botanical underline-offset-4 hover:underline"
        >
          Back to Freshness Simulator &uarr;
        </a>
      </div>
    </footer>
  );
}
