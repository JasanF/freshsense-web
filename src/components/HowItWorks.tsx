import { ArrowRight, BellRing, Cpu, Palette } from "lucide-react";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    step: "01",
    title: "Fresh",
    description:
      "Color-changing indicator attached to food packaging responds to selected spoilage compounds.",
    badge: "Low Chemical Signal",
    dotColor: "bg-status-low",
    ringColor: "ring-status-low/20",
    accentBorder: "border-t-status-low",
    icon: Palette,
  },
  {
    step: "02",
    title: "Changing",
    description:
      "Sensor or optical reader measures the color response and Python analyzes the reading.",
    badge: "Optical & Python Analysis",
    dotColor: "bg-status-moderate",
    ringColor: "ring-status-moderate/20",
    accentBorder: "border-t-status-moderate",
    icon: Cpu,
  },
  {
    step: "03",
    title: "Warning",
    description: "User receives a freshness-related warning.",
    badge: "Actionable Alert",
    dotColor: "bg-status-high",
    ringColor: "ring-status-high/20",
    accentBorder: "border-t-status-high",
    icon: BellRing,
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-y border-sage-border/70 bg-sage/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-botanical">
                02 / System Workflow
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                How FreshSense Works
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                A three-stage colorimetric pipeline bridging packaging chemistry
                with clear consumer warnings.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-sage-border bg-white px-4 py-2 text-xs font-semibold text-charcoal-muted">
              <span className="h-2.5 w-2.5 rounded-full bg-status-low" />
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-status-moderate" />
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
              <span className="h-2.5 w-2.5 rounded-full bg-status-high" />
              <span className="ml-1">Color Shift Progression</span>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.step} delayMs={idx * 90}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border border-sage-border border-t-4 ${item.accentBorder} bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-1`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-botanical">
                      {item.step} &bull; {item.title}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sage text-botanical">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-charcoal">
                    {item.step} {item.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-charcoal-muted">
                    {item.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2.5 border-t border-sage-border/80 pt-4">
                    <span
                      className={`h-3 w-3 rounded-full ${item.dotColor} ring-4 ${item.ringColor}`}
                    />
                    <span className="text-xs font-semibold text-charcoal">
                      {item.badge}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
