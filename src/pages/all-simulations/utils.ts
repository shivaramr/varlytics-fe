import type { ForecastModelResult } from "@/api/simulations/simulations.interface";

export const allSimulationstableHeadings = [
  {
    name: "Model Name",
  },
  {
    name: "Min",
  },
  {
    name: "Mean",
  },
  {
    name: "Max",
  },
  {
    name: "P(min)%",
  },
  {
    name: "P(max)%",
  },
];

export const getAllSimulationRowValues = (curr: ForecastModelResult) => [
  {
    value: curr?.name || "",
  },
  {
    value: curr?.min.toFixed(2),
  },
  {
    value: curr?.mean.toFixed(2),
  },
  {
    value: curr?.max.toFixed(2),
  },
  {
    value: `${(curr["P(min)"] * 100).toFixed(2)}%`,
  },
  {
    value: `${(curr["P(max)"] * 100).toFixed(2)}%`,
  },
];
