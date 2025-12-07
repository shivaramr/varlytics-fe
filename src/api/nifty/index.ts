import { useQuery } from "@tanstack/react-query";
import { 
  getNiftySummary, 
  getNiftyTechnicalRisk, 
  getNiftyMarketOverview, 
  getNiftyEventsSentiment 
} from "./service";

export const useNiftySummary = () => {
  return useQuery({
    queryKey: ["nifty-summary"],
    queryFn: getNiftySummary,
    staleTime: 8 * 60 * 60 * 1000, // 8 hours
    retry: false
  });
};

export const useNiftyTechnicalRisk = () => {
  return useQuery({
    queryKey: ["nifty-technical-risk"],
    queryFn: getNiftyTechnicalRisk,
    staleTime: 8 * 60 * 60 * 1000, // 8 hours
    retry: false
  });
};

export const useNiftyMarketOverview = () => {
  return useQuery({
    queryKey: ["nifty-market-overview"],
    queryFn: getNiftyMarketOverview,
    staleTime: 8 * 60 * 60 * 1000, // 8 hours
    retry: false
  });
};

export const useNiftyEventsSentiment = () => {
  return useQuery({
    queryKey: ["nifty-events-sentiment"],
    queryFn: getNiftyEventsSentiment,
    staleTime: 8 * 60 * 60 * 1000, // 8 hours
    retry: false
  });
};
