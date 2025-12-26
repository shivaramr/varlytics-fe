export interface StockFundamentals {
  symbol: string;
  longName: string;
  sector: string;
  industry: string;
  marketCap: number;
  previousClose: number;
  open: number;
  dayHigh: number;
  dayLow: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  forwardPE: number;
  trailingPE: number;
  dividendYield: number;
  beta: number;
  bookValue: number;
  priceToBook: number;
  earningsPerShare: number;
}

export type MacdResponse = {
  symbol: string;
  dates: string[];        // ISO date strings: YYYY-MM-DD
  macd: number[];
  signal: number[];
  histogram: number[];
};
