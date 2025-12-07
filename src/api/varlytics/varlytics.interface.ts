export interface VarlyticsGeneralResponse {
  model: string; // e.g., "EGARCH(1,1)"
  current_price: number;
  mean: number;
  min: number;
  max: number;
  percentile_5: number;
  percentile_95: number;
  simulations_run: number;
  days_simulated: number;
  vix_index_used: string; // e.g., "^INDIAVIX"
  vix_value: number;
  final_inference: SimulationTargetInference[];
  compressed_chart_data: string; // base64 or compressed data for rendering chart
}

export interface SimulationTargetInference {
  target_price: number;
  change_percent: number; // e.g., 5 for +5% or -2 for -2%
  direction: 'upside' | 'downside';
  probability_percent: number; // probability (e.g., 3.5)
  average_day_to_hit: number | null;
  description: string;
}
