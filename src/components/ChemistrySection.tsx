import {
  Atom,
  FlaskRound,
  GitCompareArrows,
  Microscope,
  Orbit,
  Sparkles,
} from "lucide-react";
import { Reveal } from "./Reveal";

const CHEMISTRY_CARDS = [
  {
    number: "01",
    title: "Identifies Spoilage Molecules",
    description:
      "Identifies molecules released during food spoilage so indicator design targets relevant volatile compounds.",
    icon: Atom,
  },
  {
    number: "02",
    title: "Studies Molecular Structure",
    description:
      "Studies their molecular structure, geometry, and reactive functional groups in detail.",
    icon: Orbit,
  },
  {
    number: "03",
    title: "Models Chemical Interactions",
    description:
      "Models interactions between spoilage molecules and indicator compounds before synthesis.",
    icon: GitCompareArrows,
  },
  {
    number: "04",
    title: "Compares Indicator Materials",
    description:
      "Compares possible indicator materials based on binding behavior, selectivity, and optical response.",
    icon: FlaskRound,
  },
  {
    number: "05",
    title: "Selects Lab Candidates",
    description:
      "Selects promising candidates for laboratory testing, narrowing experimental effort to top options.",
    icon: Microscope,
  },
];

export function ChemistrySection() {
  return (
    <section id="chemistry" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-botanical">
              03 / Computational Chemistry
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              Computational Chemistry Behind FreshSense
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              Before physical packaging prototypes are tested in the lab,
              computational modelling guides material screening at the molecular
              scale.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHEMISTRY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.number} delayMs={idx * 65}>
                <article className="flex h-full flex-col rounded-2xl border border-sage-border bg-sage p-6 shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-botanical/35">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-botanical shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-bold text-botanical/80">
                      STEP {card.number}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-charcoal">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {card.description}
                  </p>
                </article>
              </Reveal>
            );
          })}

          {/* Highlight Note Card filling the 6th slot of the 3x2 grid cleanly */}
          <Reveal delayMs={325}>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-botanical/25 bg-botanical-tint p-6 shadow-card">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-botanical text-white shadow-sm">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-wider text-botanical">
                  Key Principle
                </p>
                <p className="mt-2 text-lg font-bold leading-snug text-charcoal">
                  Molecular modelling predicts and explains chemical interactions.
                </p>
              </div>
              <p className="mt-4 border-t border-botanical/15 pt-4 text-xs leading-relaxed text-charcoal-muted">
                Computational screening complements laboratory validation by
                revealing why specific indicator dyes shift color when exposed to
                target spoilage volatiles.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
