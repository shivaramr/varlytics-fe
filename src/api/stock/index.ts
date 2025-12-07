import { useQuery } from "@tanstack/react-query";
import { getStockFundamentals } from "./service";

export const useStockFundamentals = (query: string, enabled = true) => {
  return useQuery({
    queryKey: ["stock-fundamentals", query],
    queryFn: () => getStockFundamentals(query),
    staleTime: 60 * 60 * 1000, // 1 hour
    enabled: enabled && query.length > 0,
  });
};

