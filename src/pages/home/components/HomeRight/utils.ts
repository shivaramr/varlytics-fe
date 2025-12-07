import type {
  NiftySummary,
  NiftyTechnicalRisk,
} from "@/api/nifty/nifty.interface";

export const getReqrdData = (niftySummary: NiftySummary | undefined) => {
  return {
    value: niftySummary?.summary_card.current_value || 0,
    valueMax: niftySummary?.summary_card["52_week_high"] || 100,
    low: niftySummary?.summary_card["52_week_low"] || 0,
    high: niftySummary?.summary_card["52_week_high"] || 100,
  };
};

export const getVolatilityArr = (
  niftyTechnicalRisk: NiftyTechnicalRisk | undefined
) => {
  return [
    {
      label: "Daily Volatility",
      value: `${niftyTechnicalRisk?.volatility.daily_volatility_percent || 0}%`,
    },
    {
      label: "Annual Volatility",
      value: `${
        niftyTechnicalRisk?.volatility.annual_volatility_percent || 0
      }%`,
    },
  ];
};
