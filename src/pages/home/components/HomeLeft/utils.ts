import type {
  NiftySummary,
  NiftyTechnicalRisk,
} from "@/api/nifty/nifty.interface";

export type CardDataItem = {
  label: string;
  value: number | string;
  isPositive?: boolean;
  trend?: number;
  info?: string;
};

export const generateCardData = (
  niftySummary: NiftySummary | undefined
): Array<CardDataItem> => {
  const daily = niftySummary?.performance.daily_change_percent;
  const weekly = niftySummary?.performance.weekly_change_percent;
  const monthly = niftySummary?.performance.monthly_change_percent;

  return [
    {
      label: "Daily Change Percentage",
      value: `${daily != null ? Math.round(daily * 100) / 100 : "--"}%`,
      isPositive: (daily ?? 0) >= 0,
    },
    {
      label: "Weekly Change Percentage",
      value: `${weekly != null ? Math.round(weekly * 100) / 100 : "--"}%`,
      isPositive: (weekly ?? 0) >= 0,
    },
    {
      label: "Monthly Change Percentage",
      value: `${monthly != null ? Math.round(monthly * 100) / 100 : "--"}%`,
      isPositive: (monthly ?? 0) >= 0,
    },
  ];
};

export const getGeneralCards = (
  niftyTechnicalRisk: NiftyTechnicalRisk | undefined
): Array<CardDataItem> => {
  return [
    {
      label: "MACD",
      value: niftyTechnicalRisk?.technical_indicators?.macd || 0,
      trend:
        (niftyTechnicalRisk?.technical_indicators?.macd || 0) -
        (niftyTechnicalRisk?.technical_indicators?.macd_signal || 0),
      info: `The MACD and its signal line indicate market trend by showing when momentum shifts — if the MACD rises above the signal line, it suggests a bullish trend, while falling below it signals a potential bearish trend.\n\nMACD now is at ${
        niftyTechnicalRisk?.technical_indicators?.macd || 0
      } and MACD Signal now is at ${
        niftyTechnicalRisk?.technical_indicators?.macd_signal || 0
      }
      `,
    },
    {
      label: "RSI",
      value: niftyTechnicalRisk?.technical_indicators?.rsi_14 || 0,
    },
  ];
};

export const getRiskMetricsCards = (
  niftyTechnicalRisk: NiftyTechnicalRisk | undefined
): Array<CardDataItem> => {
  return [
    {
      label: "Beta",
      value: niftyTechnicalRisk?.risk_metrics.beta || 0,
    },
    {
      label: "Alpha(%)",
      value: niftyTechnicalRisk?.risk_metrics.alpha_percent || 0,
    },
    {
      label: "Sharpe Ratio",
      value: niftyTechnicalRisk?.risk_metrics.sharpe_ratio || 0,
    },
  ];
};
