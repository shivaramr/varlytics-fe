export interface PMSStockCardData {
  quantity: number;
  current_price: number;
  value: number;
  weight: number;
}

export interface PMSStockCardProps {
  symbol: string;
  data: PMSStockCardData;
}
