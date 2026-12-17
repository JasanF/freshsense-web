"use client";

import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Info,
  ShieldAlert,
  SlidersHorizontal,
  XCircle,
} from "lucide-react";
import { evaluateFreshness, SIMULATOR_PRESETS } from "@/lib/freshness";
import { Reveal } from "./Reveal";

export function FreshnessSimulator() {
  const [food, setFood] = useState("Strawberries");
  const [readingInput, setReadingInput] = useState("75");

  const parsedReading =
    readingInput.trim() === "" ? Number.NaN : Number(readingInput);
  const evaluation = evaluateFreshness(parsedReading);
  const clampedSliderValue = Number.isNaN(parsedReading)
    ? 0
    : Math.max(0, Math.min(100, parsedReading));

  const displayFood = food.trim() || "Unspecified Food";

  function handlePreset(presetFood: string, presetReading: number) {
    setFood(presetFood);
    setReadingInput(String(presetReading));
  }

  function renderStatusIcon() {
    switch (evaluation.status) {
      case "low":
        return <CheckCircle2 className="h-6 w-6 text-[#16A34A]" aria-hidden="true" />;
      case "moderate":
        return (
          <AlertTriangle className="h-6 w-6 text-[#D97706]" aria-hidden="true" />
        );
      case "high":
        return <ShieldAlert className="h-6 w-6 text-[#DC2626]" aria-hidden="true" />;
      default:
        return <XCircle className="h-6 w-6 text-slate-600" aria-hidden="true" />;
    }
  }

  return (
    <section
      id="simulator"
      className="scroll-mt-20 border-y border-sage-border/70 bg-sage/55 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-botanical">
                04 / Interactive Freshness Simulator
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                Test the Colorimetric Response Logic
              </h2>
              <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                Adjust the food sample and sensor reading (0–100) to see how the
                packaging indicator patch shifts color and classifies the
                chemical signal.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-botanical/20 bg-white px-3.5 py-1.5 font-mono text-xs font-semibold text-botanical">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Client-Side Python Logic Mirror
            </span>
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Controls Column */}
            <div className="rounded-2xl border border-sage-border bg-white p-6 shadow-card sm:p-8 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-sage-border pb-4">
                <h3 className="text-lg font-bold text-charcoal">
                  Sensor Input Controls
                </h3>
                <span className="font-mono text-xs text-charcoal-subtle">
                  Range: 0 – 100
                </span>
              </div>

              {/* Quick Presets */}
              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                  Quick Presets
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {SIMULATOR_PRESETS.map((preset) => {
                    const isActive =
                      food.trim().toLowerCase() === preset.food.toLowerCase() &&
                      parsedReading === preset.reading;
                    return (
                      <button
                        key={preset.food}
                        type="button"
                        onClick={() => handlePreset(preset.food, preset.reading)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          isActive
                            ? "border-botanical bg-botanical text-white shadow-sm"
                            : "border-sage-border bg-sage text-charcoal hover:border-botanical/40 hover:bg-botanical-tint"
                        }`}
                      >
                        {preset.food} ({preset.reading})
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Food Name Input */}
              <div className="mt-6">
                <label
                  htmlFor="food-name-input"
                  className="block text-sm font-semibold text-charcoal"
                >
                  Food Sample Name
                </label>
                <input
                  id="food-name-input"
                  type="text"
                  value={food}
                  onChange={(e) => setFood(e.target.value)}
                  placeholder="e.g., Strawberries"
                  className="mt-2 w-full rounded-xl border border-sage-border bg-canvas px-4 py-3 text-sm font-medium text-charcoal outline-none transition-colors focus:border-botanical focus:ring-2 focus:ring-botanical/15"
                />
              </div>

              {/* Sensor Reading Number Input + Slider */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="sensor-reading-number"
                    className="text-sm font-semibold text-charcoal"
                  >
                    Sensor Reading
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="sensor-reading-number"
                      type="number"
                      step="1"
                      value={readingInput}
                      onChange={(e) => setReadingInput(e.target.value)}
                      aria-label="Sensor reading value"
                      className="w-24 rounded-lg border border-sage-border bg-canvas px-3 py-1.5 text-right font-mono text-sm font-bold text-charcoal outline-none transition-colors focus:border-botanical focus:ring-2 focus:ring-botanical/15"
                    />
                    <span className="font-mono text-xs text-charcoal-subtle">
                      / 100
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <input
                    id="sensor-reading-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={clampedSliderValue}
                    onChange={(e) => setReadingInput(e.target.value)}
                    aria-label="Sensor reading slider"
                    className="freshsense-slider"
                  />
                  <div className="mt-2 flex justify-between font-mono text-[11px] font-medium text-charcoal-subtle">
                    <span>0 (Fresh)</span>
                    <span className="text-[#16A34A]">34</span>
                    <span className="text-[#D97706]">35–69</span>
                    <span className="text-[#DC2626]">70–100</span>
                  </div>
                </div>

                <p className="mt-3 text-xs text-charcoal-subtle">
                  Tip: Try entering a number outside 0–100 (e.g.,{" "}
                  <button
                    type="button"
                    onClick={() => setReadingInput("120")}
                    className="font-mono font-semibold text-botanical underline underline-offset-2 hover:text-botanical-dark"
                  >
                    120
                  </button>
                  ) to verify the <span className="font-mono">Invalid Reading</span>{" "}
                  guard.
                </p>
              </div>

              {/* Threshold Legend */}
              <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl border border-sage-border bg-sage/70 p-3 text-center">
                <div className="rounded-lg bg-white/80 p-2">
                  <p className="font-mono text-xs font-bold text-[#16A34A]">
                    &lt; 35
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-charcoal-muted">
                    Low
                  </p>
                </div>
                <div className="rounded-lg bg-white/80 p-2">
                  <p className="font-mono text-xs font-bold text-[#D97706]">
                    35 – 69
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-charcoal-muted">
                    Moderate
                  </p>
                </div>
                <div className="rounded-lg bg-white/80 p-2">
                  <p className="font-mono text-xs font-bold text-[#DC2626]">
                    70 – 100
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-charcoal-muted">
                    High
                  </p>
                </div>
              </div>
            </div>

            {/* Visual Output & Packaging Indicator Badge Column */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-6">
              <div
                className={`rounded-2xl border-2 p-6 shadow-soft transition-colors duration-300 sm:p-8 ${evaluation.bgTintClass} ${evaluation.borderClass}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                      Packaging Indicator Badge
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-charcoal">
                      {displayFood}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold tracking-wide shadow-sm transition-colors duration-300 ${evaluation.badgeClass}`}
                  >
                    {evaluation.label}
                  </span>
                </div>

                {/* Dynamic Color-Changing Patch */}
                <div className="mt-6 flex flex-col items-center gap-5 rounded-2xl border border-black/5 bg-white/90 p-5 sm:flex-row">
                  <div className="relative flex shrink-0 items-center justify-center">
                    <div
                      className="flex h-28 w-28 flex-col items-center justify-center rounded-2xl border-4 border-white text-white shadow-md transition-colors duration-300"
                      style={{ backgroundColor: evaluation.dynamicIndicatorHex }}
                      aria-label={`Colorimetric indicator patch showing ${evaluation.label}`}
                    >
                      <FlaskConical
                        className="h-6 w-6 opacity-90"
                        aria-hidden="true"
                      />
                      <span className="mt-1 font-mono text-lg font-extrabold leading-none">
                        {Number.isNaN(parsedReading) ? "—" : parsedReading}
                      </span>
                      <span className="mt-1 font-mono text-[10px] uppercase tracking-wider opacity-90">
                        {evaluation.dynamicIndicatorHex}
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 text-center sm:text-left">
                    <div className="flex items-center justify-center gap-2 sm:justify-start">
                      {renderStatusIcon()}
                      <p
                        className={`text-lg font-extrabold tracking-tight ${evaluation.textClass}`}
                      >
                        {evaluation.label}
                      </p>
                    </div>
                    <p className="mt-1.5 text-sm font-semibold text-charcoal">
                      {evaluation.description}
                    </p>
                    <p className="mt-2 font-mono text-xs text-charcoal-subtle">
                      Food: {displayFood} &bull; Sensor Reading:{" "}
                      {Number.isNaN(parsedReading) ? "Empty" : parsedReading}
                    </p>
                  </div>
                </div>

                {/* Simulated Console Output */}
                <div className="mt-5 rounded-xl bg-charcoal p-4 font-mono text-xs text-emerald-100">
                  <p className="text-[11px] uppercase tracking-wider text-emerald-300/80">
                    Simulated Program Output
                  </p>
                  <div className="mt-2 space-y-1">
                    <p>Food: {displayFood}</p>
                    <p>
                      Sensor Reading:{" "}
                      {Number.isNaN(parsedReading) ? "N/A" : parsedReading}
                    </p>
                    <p className="font-semibold text-white">
                      Result: {evaluation.label} — {evaluation.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Mandatory Persistent Disclaimer */}
              <div
                role="note"
                className="flex items-start gap-3 rounded-2xl border border-amber-300/80 bg-amber-50 p-4 text-sm text-charcoal shadow-sm"
              >
                <Info
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]"
                  aria-hidden="true"
                />
                <p className="font-medium leading-snug">
                  Note: Not a food safety confirmation. Follow Food Safety
                  Guidelines.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
