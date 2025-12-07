export interface AnalysisPeriod {
  start_date: string; // ISO Date
  end_date: string; // ISO Date
  days_analyzed: number;
}

export interface CurrentPrice {
  value: number;
  date: string; // ISO Date
}

export interface Prediction {
  forecast_days: number;
  predicted_price: number;
  lower_bound: number;
  upper_bound: number;
  confidence_interval: string; // e.g., "80%"
  price_change: number;
  price_change_percent: number;
  direction: "bullish" | "bearish" | "neutral"; // inferred from context
}

export interface ModelPerformance {
  mae: number;
  rmse: number;
  mape: number;
  description: string;
}

export interface ForecastPoint {
  date: string; // ISO Date
  predicted_price: number;
  lower_bound: number;
  upper_bound: number;
}

export interface HistoricalSamplePoint {
  date: string; // ISO Date
  actual_price: number;
}

export interface TrendComponents {
  has_weekly_seasonality: boolean;
  has_yearly_seasonality: boolean;
  changepoints_detected: number;
}

export interface ProphetForecastAnalysis {
  symbol: string;
  yahoo_symbol: string;
  analysis_period: AnalysisPeriod;
  current_price: CurrentPrice;
  prediction: Prediction;
  model_performance: ModelPerformance;
  forecast_data: ForecastPoint[];
  historical_sample: HistoricalSamplePoint[];
  trend_components: TrendComponents;
  disclaimer: string;
}

export interface TrendAnalysisPoint {
  date: string; // ISO Date
  trend: number;
  weekly_effect: number;
  yearly_effect: number;
}

export interface Changepoint {
  date: string; // ISO Date
  index: number;
}

export interface TrendDescription {
  trend: string;
  weekly_effect: string;
  yearly_effect: string;
  changepoints: string;
}

export interface DetailedProphetForecastAnalysis {
  symbol: string;
  yahoo_symbol: string;
  trend_analysis: TrendAnalysisPoint[];
  changepoints: Changepoint[];
  description: TrendDescription;
}
