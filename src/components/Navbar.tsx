"use client";

import { useState } from "react";
import { Leaf, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Chemistry", href: "#chemistry" },
  { label: "Simulator", href: "#simulator" },
  { label: "Scope", href: "#scope" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sage-border/80 bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-charcoal transition-opacity hover:opacity-90"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-botanical text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Leaf className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="text-base font-extrabold tracking-tight text-botanical">
              FRESHSENSE
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-charcoal-subtle sm:block">
              Computational Chemistry
            </span>
          </div>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-charcoal-muted transition-colors hover:bg-sage hover:text-botanical"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#simulator"
            className="ml-2 rounded-lg bg-botanical px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-botanical-dark"
          >
            Run Simulator
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sage-border bg-sage/70 text-charcoal transition-colors hover:bg-sage md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-sage-border bg-canvas px-4 pb-4 pt-2 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal-muted transition-colors hover:bg-sage hover:text-botanical"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
