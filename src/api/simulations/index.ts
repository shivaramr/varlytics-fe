import { useQuery } from "@tanstack/react-query";
import { getAllSimulationResults, getAvailableSimulations, runSpecificSimulation } from "./service";

export const useAllSimulationResults = (
  {
    stockSymbol,
    num_simulations = 1000,
    num_days = 252,
    optimized = true,
  }: {
    stockSymbol: string;
    num_simulations?: number;
    num_days?: number;
    optimized?: boolean;
  },
  enabled = true
) => {
  return useQuery({
    queryKey: ["all-simulation-results", stockSymbol, num_simulations, num_days, optimized],
    queryFn: () => getAllSimulationResults({ stockSymbol, num_simulations, num_days, optimized }),
    staleTime: 15 * 60 * 1000, // 15 minutes
    enabled: enabled && stockSymbol.length > 0,
  });
};

export const useAvailableSimulations = () => {
  return useQuery({
    queryKey: ["available-simulations-list"],
    queryFn: getAvailableSimulations,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useSpecificSimulation = (
  {
    stockSymbol,
    simulation_type,
    num_simulations = 10000,
    num_days = 252 * 3,
    optimized = true,
  }: {
    stockSymbol: string;
    simulation_type: string;
    num_simulations?: number;
    num_days?: number;
    optimized?: boolean;
  },
  enabled = true
) => {
  return useQuery({
    queryKey: [
      "specific-simulation",
      stockSymbol,
      simulation_type,
      num_simulations,
      num_days,
      optimized,
    ],
    queryFn: () =>
      runSpecificSimulation({ stockSymbol, simulation_type, num_simulations, num_days, optimized }),
    staleTime: 15 * 60 * 1000, // 15 minutes
    enabled: enabled && stockSymbol.length > 0 && simulation_type.length > 0,
  });
};
