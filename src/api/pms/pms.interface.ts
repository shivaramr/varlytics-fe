
export interface PortfolioAnalysisExample {
  example_portfolio: Portfolio;
  usage: '/api/portfolio/analyze' | '/api/portfolio/var';
}

export interface Portfolio {
  holdings: PortfolioHolding[];
  num_simulations: number; // e.g., 10000
  num_days: number;        // e.g., 252 (1 year of trading days)
  confidence_level: number; // e.g., 0.995 for 99.5% confidence
}

export interface PortfolioHolding {
  symbol: string;   // Stock symbol, e.g., "TCS"
  quantity: number; // Number of shares held
}

// request body type
export interface PortfolioVarRequest {
  holdings: {
    symbol: string;
    quantity: number;
  }[];
  num_simulations: number;
  num_days: number;
  confidence_level: number;
  include_garch?: boolean; // optional
}

// Portfolio VaR API response type
export interface PortfolioVarResponse {
  status: string;
  var_analysis: {
    total_value: number;
    expected_return: number;
    portfolio_volatility: number;
    VaR: {
      variance_covariance: number;
      historical: number;
      monte_carlo: number;
      expected_shortfall: number;
    };
    probability_up: number;
    probability_down: number;
    expected_upside: number;
    expected_downside: number;
  };
}

// Portfolio composition detail type
export interface PortfolioComposition {
  [symbol: string]: {
    quantity: number;
    current_price: number;
    value: number;
    weight: number;
  };
}

// Portfolio Analyze API response type
export interface PortfolioAnalyzeResponse {
  status: string;
  portfolio_analysis: {
    total_value: number;
    expected_return: number;
    portfolio_volatility: number;
    sharpe_ratio: number;
    VaR: {
      variance_covariance: number;
      historical: number;
      monte_carlo: number;
      expected_shortfall: number;
    };
    confidence_level: number;
    forecast_horizon_days: number;
    probability_up: number;
    probability_down: number;
    expected_upside: number;
    expected_downside: number;
    portfolio_composition: PortfolioComposition;
    stress_test: {
      market_crash_20: number;
      market_crash_30: number;
      market_boom_20: number;
      market_boom_30: number;
    };
    portfolio_beta: number;
  };
}