import type { PortfolioAnalyzeResponse } from "@/api/pms/pms.interface";

export const getTopColCards = (varData: PortfolioAnalyzeResponse | undefined) => {
  return [
    {
      title: "Portfolio Overview",
      subItems: [
        {
          name: "Total Value",
          value: `₹${varData?.portfolio_analysis.total_value.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`,
          valueColor: "#1976d2",
        },
        {
          name: "Holdings",
          value: Object.entries(varData?.portfolio_analysis.portfolio_composition || []).length,
          valueColor: "", // default
        },
      ],
    },
    {
      title: "Risk Metrics",
      subItems: [
        {
          name: "Expected Return",
          value: `${((varData?.portfolio_analysis.expected_return || 0) * 100).toFixed(2)}%`,
          valueColor: "#2e7d32",
        },
        {
          name: "Portfolio Volatility",
          value: `${((varData?.portfolio_analysis.portfolio_volatility || 0) * 100).toFixed(2)}
                  %`,
          valueColor: "#ed6c02",
        },
        {
          name: "Portfolio Beta",
          value: varData?.portfolio_analysis.portfolio_beta.toFixed(4),
          info: "Portfolio: Measures how sensitive a portfolio is to overall market movements - a beta of 1 moves with the market, above 1 means higher volatility, and below 1 means lower volatility or defensiveness.",
          valueColor: "#9c27b0",
        },
        {
          name: "Sharpe Ratio",
          value: varData?.portfolio_analysis.sharpe_ratio.toFixed(4),
          info: "Sharpe Ratio: Indicates risk-adjusted returns - a value above 1 is good, above 2 is very good, and above 3 is excellent, while values below 1 suggest lower risk-adjusted performance.",
          valueColor: "#1976d2",
        },
      ],
    },
  ];
};

export const getVaRCards = (varData: PortfolioAnalyzeResponse | undefined) => {
  return [
    {
      label: "Variance-Covariance VaR",
      value: varData?.portfolio_analysis.VaR.variance_covariance || 0,
    },
    {
      label: "Historical VaR",
      value: varData?.portfolio_analysis.VaR.historical || 0,
    },
    {
      label: "Monte Carlo VaR",
      value: varData?.portfolio_analysis.VaR.monte_carlo || 0,
    },
    {
      label: "Expected Shortfall (CVaR)",
      value: varData?.portfolio_analysis.VaR.expected_shortfall || 0,
    },
  ];
};

export const getHorizonCards = (varData: PortfolioAnalyzeResponse | undefined) => {
  return [
    {
      name: "Forecast Horizon",
      value: `${varData?.portfolio_analysis.forecast_horizon_days} days`,
      color: "#1976d2",
      bgColor: "#e3f2fd",
    },
  ];
};

export const getBottom2ColCards = (varData: PortfolioAnalyzeResponse | undefined) => {
  return [
    {
      title: "Movement Probabilities",
      subItems: [
        {
          name: "Probability Up",
          value: `${((varData?.portfolio_analysis.probability_up || 0) * 100).toFixed(2)}%`,
          color: "#2e7d32",
          bgColor: "#e8f5e9",
        },
        {
          name: "Probability Down",
          value: `${((varData?.portfolio_analysis.probability_down || 0) * 100).toFixed(2)}%`,
          color: "#d32f2f",
          bgColor: "#ffebee",
        },
      ],
    },
    {
      title: "Expected Movements",
      subItems: [
        {
          name: "Expected Upside",
          value: `₹${varData?.portfolio_analysis.expected_upside.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`,
          color: "#2e7d32",
          bgColor: "#e8f5e9",
        },
        {
          name: "Expected Downside",
          value: `₹${varData?.portfolio_analysis.expected_downside.toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}`,
          color: "#d32f2f",
          bgColor: "#ffebee",
        },
      ],
    },
  ];
};

export const getStressTestCards = (varData: PortfolioAnalyzeResponse | undefined) => {
  return [
    {
      title: "Stress Test Scenarios",
      subItems: [
        {
          name: "Market Crash (-20%)",
          value: `₹${varData?.portfolio_analysis.stress_test.market_crash_20.toLocaleString(
            "en-IN",
            { minimumFractionDigits: 2, maximumFractionDigits: 2 }
          )}`,
          color: "#d32f2f",
          bgColor: "#ffebee",
        },
        {
          name: "Market Crash (-30%)",
          value: `₹${varData?.portfolio_analysis.stress_test.market_crash_30.toLocaleString(
            "en-IN",
            { minimumFractionDigits: 2, maximumFractionDigits: 2 }
          )}`,
          color: "#b71c1c",
          bgColor: "#ffcdd2",
        },
        {
          name: "Market Boom (+20%)",
          value: `₹${varData?.portfolio_analysis.stress_test.market_boom_20.toLocaleString(
            "en-IN",
            { minimumFractionDigits: 2, maximumFractionDigits: 2 }
          )}`,
          color: "#2e7d32",
          bgColor: "#e8f5e9",
        },
        {
          name: "Market Boom (+30%)",
          value: `₹${varData?.portfolio_analysis.stress_test.market_boom_30.toLocaleString(
            "en-IN",
            { minimumFractionDigits: 2, maximumFractionDigits: 2 }
          )}`,
          color: "#1b5e20",
          bgColor: "#c8e6c9",
        },
      ],
    },
  ];
};
