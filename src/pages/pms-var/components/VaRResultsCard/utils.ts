import type { PortfolioVarResponse } from "@/api/pms/pms.interface";

export const getVaRResultsCardTopRow = (
  varData: PortfolioVarResponse | undefined,
  rowsLength: number
) => [
  {
    title: "Portfolio Overview",
    subItems: [
      {
        title: "Total Value",
        value: `₹${varData?.var_analysis.total_value.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
        valueColor: "#1976d2",
      },
      {
        title: "Holdings",
        value: rowsLength,
        valueColor: "",
      },
    ],
  },
  {
    title: "Risk Metrics",
    subItems: [
      {
        title: "Expected Return",
        value: `${((varData?.var_analysis?.expected_return || 0) * 100).toFixed(
          2
        )}%`,
        valueColor: "#2e7d32",
      },
      {
        title: "Portfolio Volatility",
        value: `${(
          (varData?.var_analysis.portfolio_volatility || 0) * 100
        ).toFixed(2)}%`,
        valueColor: "#ed6c02",
      },
    ],
  },
];

export const getVaRResultsCardMiddleRow = (
  varData: PortfolioVarResponse | undefined
) => [
  {
    title: "Value at Risk (VaR)",
    subItems: [
      {
        title: "Variance-Covariance VaR",
        value: `₹${Math.abs(
          varData?.var_analysis.VaR.variance_covariance || 0
        ).toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
      },
      {
        title: "Historical VaR",
        value: `₹${Math.abs(
          varData?.var_analysis.VaR.historical || 0
        ).toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
      },
      {
        title: "Monte Carlo VaR",
        value: ` ₹${Math.abs(
          varData?.var_analysis.VaR.monte_carlo || 0
        ).toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
      },
      {
        title: "Expected Shortfall (CVaR)",
        value: `₹${Math.abs(
          varData?.var_analysis.VaR.expected_shortfall || 0
        ).toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
        backgroundColor: "#ffebee",
        borderColor: "#d32f2f",
      },
    ],
  },
];

export const getVaRResultsCardBottomRow = (
  varData: PortfolioVarResponse | undefined
) => [
  {
    title: "Movement Probabilities",
    subItems: [
      {
        title: "Probability Up",
        value: `${((varData?.var_analysis.probability_up || 0) * 100).toFixed(
          2
        )}%`,
        color: "#2e7d32",
        backgroundColor: "#e8f5e9",
      },
      {
        title: "Probability Down",
        value: `${((varData?.var_analysis.probability_down || 0) * 100).toFixed(
          2
        )}%`,
        color: "#d32f2f",
        backgroundColor: "#ffebee",
      },
    ],
  },
  {
    title: "Expected Movements",
    subItems: [
      {
        title: "Expected Upside",
        value: `₹${varData?.var_analysis.expected_upside.toLocaleString(
          "en-IN",
          { minimumFractionDigits: 2, maximumFractionDigits: 2 }
        )}`,
        color: "#2e7d32",
        backgroundColor: "#e8f5e9",
      },
      {
        title: "Expected Downside",
        value: `₹${Math.abs(
          varData?.var_analysis.expected_downside || 0
        ).toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
        color: "#d32f2f",
        backgroundColor: "#ffebee",
      },
    ],
  },
];
