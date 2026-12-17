import {
  AlertCircle,
  CalendarX2,
  EyeOff,
  Recycle,
  Target,
} from "lucide-react";
import { Reveal } from "./Reveal";

const PROBLEMS = [
  {
    title: "Everyday Spoilage Challenge",
    description:
      "Food spoilage is an everyday problem across households, retail shelves, and supply chains.",
    icon: AlertCircle,
  },
  {
    title: "Invisible Early Changes",
    description:
      "Early freshness is hard to detect visually before noticeable odor, texture, or mold appears.",
    icon: EyeOff,
  },
  {
    title: "Static Expiry Dates",
    description:
      "Printed expiry dates estimate shelf life under ideal conditions and don't measure actual packaging condition.",
    icon: CalendarX2,
  },
  {
    title: "Financial & Environmental Loss",
    description:
      "Preventable food waste causes significant financial loss for consumers and avoidable environmental impact.",
    icon: Recycle,
  },
];

export function ProblemObjective() {
  return (
    <section id="overview" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-botanical">
              01 / Problem Statement &amp; Objective
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Why Packaging Needs Chemical Intelligence
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              Conventional food labels rely on static dates rather than real-time
              chemical cues inside the package.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delayMs={idx * 70}>
                <article className="flex h-full flex-col rounded-2xl border border-sage-border bg-sage p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-botanical/35">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-botanical shadow-sm">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Objective Highlight Box */}
        <Reveal delayMs={200}>
          <div className="mt-10 rounded-2xl border border-botanical/25 bg-botanical p-6 text-white shadow-soft sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Target className="h-7 w-7 text-white" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-200">
                  Project Objective
                </p>
                <p className="mt-1.5 text-lg font-semibold leading-snug sm:text-xl">
                  Develop a smart packaging concept that indicates chemical
                  changes through color responses.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
