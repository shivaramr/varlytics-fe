export type StockItem = {
  symbol: string;
  name: string;
  is_index: boolean;
  sub_symbol?: string;
};

export type StocksResult = StockItem[];
