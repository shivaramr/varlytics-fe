import { useQuery } from "@tanstack/react-query";
import { getSamplePortfolio, postPortfolioVar, postPortfolioAnalyze } from "./service";
import type { PortfolioVarRequest } from "./pms.interface";

export const useSamplePortfolio = () => {
  return useQuery({
    queryKey: ["sample-portfolio"],
    queryFn: getSamplePortfolio,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const usePortfolioVar = (body: PortfolioVarRequest, enabled = true) => {
  return useQuery({
    queryKey: ["portfolio-var", body],
    queryFn: () => postPortfolioVar(body),
    staleTime: 10 * 60 * 1000, // 10 minutes
    enabled,
  });
};

export const usePortfolioAnalyze = (body: PortfolioVarRequest, enabled = true) => {
  return useQuery({
    queryKey: ["portfolio-analyze", body],
    queryFn: () => postPortfolioAnalyze(body),
    staleTime: 10 * 60 * 1000, // 10 minutes
    enabled,
  });
};

