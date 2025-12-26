import { useQuery } from "@tanstack/react-query";
import { getStockFundamentals, getStockMACD } from "./service";
import type { MacdResponse, StockFundamentals } from "./stock.interface";

export const useStockFundamentals = (query: string, enabled = true) => {
  return useQuery<StockFundamentals>({
    queryKey: ["stock-fundamentals", query],
    queryFn: () => getStockFundamentals(query),
    staleTime: 60 * 60 * 1000, // 1 hour
    enabled: enabled && query.length > 0,
  });
};

export function useStockMACD(symbol: string, enabled = true) {
  return useQuery<MacdResponse>({
    queryKey: ["stock-macd", symbol],
    queryFn: () => getStockMACD(symbol),
    enabled: enabled && symbol.length > 0,
    staleTime: 1000 * 60 * 5,     // 5 minutes cache
    retry: 1
  });
}
