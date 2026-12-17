export type FreshnessStatusKey = "invalid" | "low" | "moderate" | "high";

export interface FreshnessEvaluation {
  status: FreshnessStatusKey;
  label: string;
  description: string;
  colorHex: string;
  bgTintClass: string;
  borderClass: string;
  badgeClass: string;
  textClass: string;
  swatchGradient: string;
  /** Continuous colorimetric shift across 0-100 for the indicator patch preview */
  dynamicIndicatorHex: string;
}

export interface SimulatorPreset {
  food: string;
  reading: number;
  tag: string;
}

export const SIMULATOR_PRESETS: SimulatorPreset[] = [
  { food: "Fresh Milk", reading: 18, tag: "Low" },
  { food: "Cut Apple", reading: 52, tag: "Moderate" },
  { food: "Strawberries", reading: 75, tag: "High" },
];

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t);
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((val) => Math.max(0, Math.min(255, val)).toString(16).padStart(2, "0"))
      .join("")
  );
}

/**
 * Computes a smooth colorimetric shift from botanical/fresh green (#16A34A)
 * through amber (#D97706) to alert crimson (#DC2626) based on sensor reading 0-100.
 */
export function getDynamicPatchHex(reading: number): string {
  if (Number.isNaN(reading) || reading < 0 || reading > 100) {
    return "#64748B";
  }

  const green = { r: 22, g: 163, b: 74 }; // #16A34A
  const amber = { r: 217, g: 119, b: 6 }; // #D97706
  const red = { r: 220, g: 38, b: 38 }; // #DC2626

  if (reading <= 50) {
    const t = reading / 50;
    return rgbToHex(
      lerpChannel(green.r, amber.r, t),
      lerpChannel(green.g, amber.g, t),
      lerpChannel(green.b, amber.b, t)
    );
  }

  const t = (reading - 50) / 50;
  return rgbToHex(
    lerpChannel(amber.r, red.r, t),
    lerpChannel(amber.g, red.g, t),
    lerpChannel(amber.b, red.b, t)
  );
}

/**
 * Mirrors the exact Python check_freshness(food, reading) conditional thresholds:
 * - reading < 0 or reading > 100 -> Invalid Reading
 * - reading < 35 -> LOW RESPONSE
 * - reading < 70 -> MODERATE RESPONSE
 * - else (70..100) -> HIGH RESPONSE
 */
export function evaluateFreshness(reading: number): FreshnessEvaluation {
  if (Number.isNaN(reading) || reading < 0 || reading > 100) {
    return {
      status: "invalid",
      label: "Invalid Reading",
      description: "Sensor reading must be between 0 and 100.",
      colorHex: "#475569",
      bgTintClass: "bg-slate-100",
      borderClass: "border-slate-300",
      badgeClass: "bg-slate-700 text-white",
      textClass: "text-slate-700",
      swatchGradient: "from-slate-500 to-slate-600",
      dynamicIndicatorHex: "#64748B",
    };
  }

  const dynamicIndicatorHex = getDynamicPatchHex(reading);

  if (reading < 35) {
    return {
      status: "low",
      label: "LOW RESPONSE",
      description: "No strong change indicated",
      colorHex: "#16A34A",
      bgTintClass: "bg-emerald-50/80",
      borderClass: "border-[#16A34A]/35",
      badgeClass: "bg-[#16A34A] text-white",
      textClass: "text-[#15803D]",
      swatchGradient: "from-[#16A34A] to-[#22C55E]",
      dynamicIndicatorHex,
    };
  }

  if (reading < 70) {
    return {
      status: "moderate",
      label: "MODERATE RESPONSE",
      description: "Possible freshness change",
      colorHex: "#D97706",
      bgTintClass: "bg-amber-50/80",
      borderClass: "border-[#D97706]/40",
      badgeClass: "bg-[#D97706] text-white",
      textClass: "text-[#B45309]",
      swatchGradient: "from-[#D97706] to-[#F59E0B]",
      dynamicIndicatorHex,
    };
  }

  return {
    status: "high",
    label: "HIGH RESPONSE",
    description: "Strong spoilage-related signal",
    colorHex: "#DC2626",
    bgTintClass: "bg-red-50/85",
    borderClass: "border-[#DC2626]/40",
    badgeClass: "bg-[#DC2626] text-white",
    textClass: "text-[#B91C1C]",
    swatchGradient: "from-[#DC2626] to-[#EF4444]",
    dynamicIndicatorHex,
  };
}
