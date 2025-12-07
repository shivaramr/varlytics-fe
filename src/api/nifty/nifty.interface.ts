export type Sample_recent = Array<{
  date: string; // ISO date string
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}>;

export interface NiftySummary {
  summary_card: {
    current_value: number;
    today_change_percent: number;
    volume: number;
    market_cap: string; // "N/A" or string
    pe_ratio: string; // "N/A" or string
    "52_week_high": number;
    "52_week_low": number;
  };
  performance: {
    daily_change_percent: number;
    weekly_change_percent: number;
    monthly_change_percent: number;
  };
  historical_data: {
    period: string;
    data_points: number;
    sample_recent: Sample_recent;
  };
}

export interface NiftyTechnicalRisk {
  technical_indicators: {
    current_price: number;
    sma_20: number;
    sma_50: number;
    sma_200: number;
    rsi_14: number;
    macd: number;
    macd_signal: number;
    bollinger_upper: number;
    bollinger_middle: number;
    bollinger_lower: number;
  };
  volatility: {
    daily_volatility_percent: number;
    annual_volatility_percent: number;
  };
  value_at_risk: {
    var_95_percent: number;
    var_99_percent: number;
    cvar_95_percent: number;
    cvar_99_percent: number;
    confidence_levels: string; // e.g., "95% and 99%"
  };
  risk_metrics: {
    beta: number;
    alpha_percent: number;
    sharpe_ratio: number;
  };
}

export interface NiftyMarketOverview {
  market_breadth: {
    advancing: number;
    declining: number;
    unchanged: number;
    advance_decline_ratio: number;
    total_stocks_analyzed: number;
  };
  top_gainers: Array<{
    symbol: string;
    name: string;
    current_price: number;
    change_percent: number;
    sector: string;
  }>;
  top_losers: Array<{
    symbol: string;
    name: string;
    current_price: number;
    change_percent: number;
    sector: string;
  }>;
  sector_performance: Array<{
    sector: string;
    avg_change_percent: number;
    stocks_count: number;
  }>;
}

export interface NiftyEventsSentiment {
  market_sentiment: {
    overall_sentiment: string; // e.g. "Neutral"
    sentiment_score: number; // e.g. 50
    description: string; // e.g. "Based on recent 5-day performance analysis"
  };
  news_feed: Array<{
    title: string;
    publisher: string;
    link: string;
    published_date: string; // ISO datetime string
    summary: string;
    thumbnail: string | null; // URL string or null
  }>;
  upcoming_events: Array<{
    title: string;
    link: string;
    published_date: string; // ISO datetime string
    source: string;
  }>;
}
