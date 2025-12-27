export type MacdTrend = "BULLISH" | "BEARISH" | "NEUTRAL";
export type MacdStrength = "STRONG" | "MODERATE" | "WEAK";

export type MacdResult = {
  trend: MacdTrend;
  strength: MacdStrength;
  reason: string;
};

/**
 * Analyses MACD data and returns trend classification
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function analyseMacdTrend(data: any): MacdResult | null {
  if (!data || data.length < 3) return null;

  const last = data.at(-1);
  const prev = data.at(-2);
  const prev2 = data.at(-3);

  if (!last || !prev || !prev2) return null;

  const { macdVal, signalVal, histogramVal } = last;

  let score = 0;
  const reasons: string[] = [];

  // 1️⃣ MACD vs Signal
  if (macdVal > signalVal) {
    score += 2;
    reasons.push("MACD above Signal");
  } else if (macdVal < signalVal) {
    score -= 2;
    reasons.push("MACD below Signal");
  }

  // 2️⃣ Histogram momentum
  if (histogramVal > prev.histogramVal) {
    score += 1;
    reasons.push("Histogram rising");
  } else if (histogramVal < prev.histogramVal) {
    score -= 1;
    reasons.push("Histogram falling");
  }

  // 3️⃣ Zero line context
  if (macdVal > 0 && signalVal > 0) {
    score += 1;
    reasons.push("Above zero line");
  } else if (macdVal < 0 && signalVal < 0) {
    score -= 1;
    reasons.push("Below zero line");
  }

  // 🧠 Final classification
  if (score >= 3) {
    return {
      trend: "BULLISH",
      strength: "STRONG",
      reason: reasons.join(", "),
    };
  }

  if (score === 2) {
    return {
      trend: "BULLISH",
      strength: "MODERATE",
      reason: reasons.join(", "),
    };
  }

  if (score <= -3) {
    return {
      trend: "BEARISH",
      strength: "STRONG",
      reason: reasons.join(", "),
    };
  }

  if (score === -2) {
    return {
      trend: "BEARISH",
      strength: "MODERATE",
      reason: reasons.join(", "),
    };
  }

  return {
    trend: "NEUTRAL",
    strength: "WEAK",
    reason: "No clear MACD direction",
  };
}

export const getAlertSeverity = (macdResult: MacdResult | null) => {
  if (!macdResult) return "info";

  switch (macdResult.trend) {
    case "BULLISH":
      return macdResult.strength === "STRONG" ? "success" : "warning";

    case "BEARISH":
      return macdResult.strength === "STRONG" ? "error" : "warning";

    case "NEUTRAL":
      return "info";

    default:
      return "info";
  }
};
