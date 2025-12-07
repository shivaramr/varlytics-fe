export interface ForecastModelResult {
  name?: string;
  mean: number;
  min: number;
  max: number;
  "P(min)": number;
  "P(max)": number;
}

export interface ForecastResults {
  [modelName: string]: ForecastModelResult;
}

export interface ForecastSimulation {
  symbol: string;
  num_simulations: number;
  num_days: number;
  optimized: boolean;
  results: ForecastResults;
}

export type SimulationCategory =
  | "GARCH"
  | "EGARCH"
  | "GJR-GARCH"
  | "Classical";

export type SimulationType =
  | "garch-n"
  | "garch-t"
  | "garch-ged"
  | "garch-skewed-n"
  | "garch-skewed-t"
  | "garch-skewed-ged"
  | "egarch-n"
  | "egarch-t"
  | "egarch-ged"
  | "egarch-skewed-n"
  | "egarch-skewed-t"
  | "egarch-skewed-ged"
  | "gjr-garch-n"
  | "gjr-garch-t"
  | "gjr-garch-ged"
  | "gjr-garch-skewed-n"
  | "gjr-garch-skewed-t"
  | "gjr-garch-skewed-ged"
  | "historical"
  | "monte-carlo"
  | "risk-metrics"
  | "simple-variance";

export interface SimulationMetadata {
  total_simulations: number;
  simulation_types: SimulationType[];
  categories: Record<SimulationCategory, SimulationType[]>;
}

// Chart line point (a single series over time)
export interface ChartLinePoint {
  x: number;
  [key: `y${number}`]: number;
}

// Histogram bin
export interface HistogramBin {
  bin: number;
  count: number;
}

// Chart data structure
export interface ChartData {
  line_chart_data: ChartLinePoint[];
  histogram_data: HistogramBin[];
}

// Result metrics for a single simulation type
export interface SimulationResultDetails {
  mean: number;
  min: number;
  max: number;
  "P(min)": number;
  "P(max)": number;
  chart_data: ChartData;
}

// Complete simulation result
export interface SimulationResult {
  symbol: string;
  simulation_type: SimulationType; // Assuming SimulationType is already defined elsewhere
  num_simulations: number;
  num_days: number;
  result: SimulationResultDetails;
}
