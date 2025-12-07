import { useQuery } from "@tanstack/react-query";
import { getPricePrediction, getDetailedPricePrediction } from "./service";

export const usePricePrediction = ({ query, forecast_days = 30 }: { query: string; forecast_days?: number }, enabled = true) => {
  return useQuery({
    queryKey: ["price-prediction", query, forecast_days],
    queryFn: () => getPricePrediction({ query, forecast_days }),
    staleTime: 30 * 60 * 1000, // 30 minutes
    enabled: enabled && query.length > 0,
  });
};

export const useDetailedPricePrediction = ({ query, forecast_days = 30 }: { query: string; forecast_days?: number }, enabled = true) => {
  return useQuery({
    queryKey: ["detailed-price-prediction", query, forecast_days],
    queryFn: () => getDetailedPricePrediction({ query, forecast_days }),
    staleTime: 30 * 60 * 1000, // 30 minutes
    enabled: enabled && query.length > 0,
  });
};

