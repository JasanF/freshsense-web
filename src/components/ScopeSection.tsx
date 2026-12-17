import {
  AlertTriangle,
  CheckCircle2,
  Rocket,
  Sparkles,
} from "lucide-react";
import { Reveal } from "./Reveal";

const BENEFITS_AND_APPLICATIONS = [
  "Reduce avoidable food waste",
  "Additional freshness info",
  "Better storage decisions",
  "Supermarkets & food transport",
  "Sustainable packaging innovation",
];

const LIMITATIONS = [
  "Different foods release different compounds",
  "Calibration needed per sensor",
  "Laboratory testing required",
  "Cannot guarantee food safety",
];

const FUTURE_SCOPE = [
  "Real-time sensor integration",
  "Mobile app connectivity",
  "Food-specific indicator labels",
  "Improved molecular modelling",
  "Experimental validation with real food samples",
];

export function ScopeSection() {
  return (
    <section
      id="scope"
      className="scroll-mt-20 border-t border-sage-border/70 bg-sage/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-botanical">
              06 / Impact, Constraints &amp; Roadmap
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Advantages, Applications, Limitations &amp; Future Scope
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              A balanced scientific evaluation of where FreshSense adds value,
              current experimental boundaries, and next research milestones.
            </p>
          </div>
        </Reveal>

        {/* Two-Column Layout */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Left Column: Benefits & Applications */}
          <Reveal delayMs={60}>
            <div className="flex h-full flex-col rounded-2xl border border-sage-border bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-botanical-tint text-botanical">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-charcoal">
                    Benefits &amp; Applications
                  </h3>
                  <p className="text-xs font-medium text-charcoal-subtle">
                    Consumer, Retail &amp; Sustainability Impact
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {BENEFITS_AND_APPLICATIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-sage-border/80 bg-sage/60 px-4 py-3 text-sm font-medium text-charcoal"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-status-low"
                      aria-hidden="true"
                    />
                    <span className="capitalize">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Column: Limitations */}
          <Reveal delayMs={120}>
            <div className="flex h-full flex-col rounded-2xl border border-sage-border bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100/80 text-[#B45309]">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold text-charcoal">
                    Limitations
                  </h3>
                  <p className="text-xs font-medium text-charcoal-subtle">
                    Scientific &amp; Practical Boundaries
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {LIMITATIONS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/70 px-4 py-3 text-sm font-medium text-charcoal"
                  >
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-status-moderate"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-auto pt-6 text-xs leading-relaxed text-charcoal-muted">
                Colorimetric indicators provide supplementary chemical signals
                only and must always be paired with standard food safety
                practices.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Two-Column Future Scope Banner */}
        <Reveal delayMs={180}>
          <div className="mt-6 rounded-2xl border border-botanical/20 bg-white p-6 shadow-card sm:p-8">
            <div className="grid items-start gap-6 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full bg-botanical-tint px-3 py-1 text-xs font-semibold text-botanical">
                  <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
                  Research Roadmap
                </div>
                <h3 className="mt-3 text-2xl font-bold text-charcoal">
                  Future Scope
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                  Expanding the computational concept into calibrated,
                  food-specific smart labels validated with real packaging trials.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
                {FUTURE_SCOPE.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-sage-border bg-sage/65 px-4 py-3"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-botanical font-mono text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium text-charcoal">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
