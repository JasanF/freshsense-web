"use client";

import { useState } from "react";
import { Check, Code2, Copy, Terminal } from "lucide-react";
import { Reveal } from "./Reveal";

const PSEUDOCODE = `START
  INPUT food_name
  INPUT sensor_reading

  IF sensor_reading < 0 OR sensor_reading > 100 THEN
      DISPLAY "Invalid Reading"
  ELSE IF sensor_reading < 35 THEN
      DISPLAY "LOW RESPONSE: No strong change indicated"
  ELSE IF sensor_reading < 70 THEN
      DISPLAY "MODERATE RESPONSE: Possible freshness change"
  ELSE
      DISPLAY "HIGH RESPONSE: Strong spoilage-related signal"
  END IF

  DISPLAY "Note: Not a food safety confirmation. Follow Food Safety Guidelines."
END`;

const PYTHON_CODE = `def check_freshness(food, reading):
    print(f"Food: {food}")
    print(f"Sensor Reading: {reading}")

    if reading < 0 or reading > 100:
        print("Invalid Reading")
    elif reading < 35:
        print("LOW RESPONSE - No strong change indicated")
    elif reading < 70:
        print("MODERATE RESPONSE - Possible freshness change")
    else:
        print("HIGH RESPONSE - Strong spoilage-related signal")

    print("Note: Not a food safety confirmation. Follow Food Safety Guidelines.")


# Sample execution
check_freshness("Strawberries", 75)`;

const SAMPLE_OUTPUT = `Food: Strawberries
Sensor Reading: 75
HIGH RESPONSE - Strong spoilage-related signal
Note: Not a food safety confirmation. Follow Food Safety Guidelines.`;

export function CodeShowcase() {
  const [activeTab, setActiveTab] = useState<"pseudocode" | "python">("python");
  const [copied, setCopied] = useState(false);

  const displayedCode = activeTab === "python" ? PYTHON_CODE : PSEUDOCODE;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(displayedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  }

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-botanical">
              05 / Code &amp; Algorithm Showcase
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
              From Pseudocode to Python Implementation
            </h2>
            <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
              Compare the structured algorithm logic with the{" "}
              <code className="rounded bg-sage px-1.5 py-0.5 font-mono text-sm font-semibold text-botanical">
                check_freshness(food, reading)
              </code>{" "}
              Python function and its sample output.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Code Panel */}
            <div className="overflow-hidden rounded-2xl border border-sage-border bg-[#16201D] text-slate-100 shadow-soft lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1D2A26] px-4 py-3 sm:px-5">
                <div
                  role="tablist"
                  aria-label="Algorithm format switcher"
                  className="inline-flex rounded-xl bg-[#111917] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "pseudocode"}
                    onClick={() => setActiveTab("pseudocode")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      activeTab === "pseudocode"
                        ? "bg-botanical text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Pseudocode
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === "python"}
                    onClick={() => setActiveTab("python")}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      activeTab === "python"
                        ? "bg-botanical text-white"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Python Implementation
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="overflow-x-auto p-5 sm:p-6">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs text-emerald-300/80">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {activeTab === "python"
                      ? "freshsense_analyzer.py"
                      : "freshsense_algorithm.pseudo"}
                  </span>
                </div>
                <pre className="font-mono text-xs leading-relaxed text-emerald-50 sm:text-[13px]">
                  <code>{displayedCode}</code>
                </pre>
              </div>
            </div>

            {/* Sample Output Panel */}
            <div className="flex flex-col justify-between rounded-2xl border border-sage-border bg-sage p-6 shadow-card lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-sage-border pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-botanical text-white">
                      <Terminal className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-charcoal">
                        Sample Execution Output
                      </h3>
                      <p className="font-mono text-xs text-charcoal-subtle">
                        check_freshness(&quot;Strawberries&quot;, 75)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-charcoal/10 bg-[#16201D] p-4 font-mono text-xs leading-relaxed text-emerald-100">
                  <pre className="whitespace-pre-wrap">{SAMPLE_OUTPUT}</pre>
                </div>

                <div className="mt-5 rounded-xl border border-[#DC2626]/30 bg-red-50/85 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#B91C1C]">
                      Classification Result
                    </span>
                    <span className="rounded-full bg-[#DC2626] px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                      HIGH RESPONSE
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-charcoal">
                    Reading <strong>75</strong> triggers the{" "}
                    <span className="font-mono font-semibold text-[#B91C1C]">
                      &gt;= 70
                    </span>{" "}
                    branch for <strong>Strawberries</strong>, warning of a
                    strong spoilage-related signal.
                  </p>
                </div>
              </div>

              <p className="mt-5 border-t border-sage-border pt-4 text-xs leading-relaxed text-charcoal-muted">
                Note: Not a food safety confirmation. Follow Food Safety
                Guidelines.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
