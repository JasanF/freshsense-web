import { ArrowDown, Atom, FlaskConical, ShieldAlert, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-sage-border/70 bg-gradient-to-b from-sage/70 via-canvas to-canvas pb-16 pt-12 sm:pb-24 sm:pt-20">
      {/* Subtle botanical grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #cbd8c7 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-botanical/20 bg-botanical-tint px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-botanical">
              <Atom className="h-3.5 w-3.5" aria-hidden="true" />
              Smart Packaging &bull; Colorimetric Concept
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
              <span className="text-botanical">FRESHSENSE</span>
            </h1>

            <p className="mt-4 max-w-2xl text-xl font-semibold leading-snug text-charcoal sm:text-2xl">
              Smart Food Packaging That Warns You Before Food Spoils
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal-muted">
              An academic Computational Chemistry exploration combining
              color-responsive indicator materials, optical sensing, and Python
              threshold analysis to visualize early spoilage signals inside food
              packaging.
            </p>

            {/* Author & Academic Metadata */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-lg border border-sage-border bg-sage px-3 py-1.5 text-xs font-semibold text-charcoal sm:text-sm">
                Author: Muhidha Muthukumar
              </span>
              <span className="inline-flex items-center rounded-lg border border-sage-border bg-sage px-3 py-1.5 font-mono text-xs font-medium text-charcoal-muted sm:text-sm">
                USN: 26BTRCN110
              </span>
              <span className="inline-flex items-center rounded-lg border border-botanical/20 bg-botanical-tint/70 px-3 py-1.5 text-xs font-semibold text-botanical sm:text-sm">
                Subject: Computational Chemistry
              </span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#simulator"
                className="inline-flex items-center gap-2.5 rounded-xl bg-botanical px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-botanical-dark sm:text-base"
              >
                Try Freshness Simulator
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#chemistry"
                className="inline-flex items-center gap-2 rounded-xl border border-sage-border bg-white px-5 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:border-botanical/40 hover:bg-sage sm:text-base"
              >
                <FlaskConical className="h-4 w-4 text-botanical" aria-hidden="true" />
                Explore Chemistry
              </a>
            </div>
          </div>

          {/* Right Scientific Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-sage-border bg-white p-6 shadow-soft">
              <div className="flex items-center justify-between border-b border-sage-border pb-4">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-charcoal-subtle">
                    Indicator Response Spectrum
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-charcoal">
                    Colorimetric Packaging Concept
                  </p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage text-botanical">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              {/* Three Color Zones */}
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between rounded-xl border border-[#16A34A]/25 bg-emerald-50/70 p-3.5 transition-transform duration-200 hover:scale-[1.01]">
                  <div className="flex items-center gap-3">
                    <span className="h-4 w-4 rounded-full bg-status-low ring-4 ring-status-low/20" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-[#15803D]">
                        01 Fresh &bull; Low Response
                      </p>
                      <p className="text-xs text-charcoal-muted">
                        Reading 0–34 &bull; No strong change indicated
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#15803D]">
                    &lt; 35
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#D97706]/30 bg-amber-50/75 p-3.5 transition-transform duration-200 hover:scale-[1.01]">
                  <div className="flex items-center gap-3">
                    <span className="h-4 w-4 rounded-full bg-status-moderate ring-4 ring-status-moderate/20" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-[#B45309]">
                        02 Changing &bull; Moderate Response
                      </p>
                      <p className="text-xs text-charcoal-muted">
                        Reading 35–69 &bull; Possible freshness change
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#B45309]">
                    35–69
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-[#DC2626]/30 bg-red-50/75 p-3.5 transition-transform duration-200 hover:scale-[1.01]">
                  <div className="flex items-center gap-3">
                    <span className="h-4 w-4 rounded-full bg-status-high ring-4 ring-status-high/20" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wide text-[#B91C1C]">
                        03 Warning &bull; High Response
                      </p>
                      <p className="text-xs text-charcoal-muted">
                        Reading 70–100 &bull; Strong spoilage-related signal
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#B91C1C]">
                    70–100
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-sage px-3.5 py-3 text-xs text-charcoal-muted">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-botanical"
                  aria-hidden="true"
                />
                <span>
                  Designed as an early chemical-response indicator concept, not a
                  standalone food safety guarantee.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
