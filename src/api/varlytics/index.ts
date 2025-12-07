import { useQuery } from "@tanstack/react-query";
import { getVarlyticsSimulation, getVarlyticsSpecialSimulation } from "./service";

export const useVarlyticsSimulation = ({
  stockSymbol,
  num_simulations = 10000,
  num_days = 252 * 3,
}: {
  stockSymbol: string;
  num_simulations?: number;
  num_days?: number;
}, enabled = true) => {
  return useQuery({
    queryKey: ["varlytics-simulation", stockSymbol, num_simulations, num_days],
    queryFn: () => getVarlyticsSimulation({ stockSymbol, num_simulations, num_days }),
    staleTime: 15 * 60 * 1000, // 15 minutes
    enabled: enabled && stockSymbol.length > 0,
  });
};

export const useVarlyticsSpecialSimulation = ({
  stockSymbol,
  num_simulations = 10000,
  num_days = 252 * 3,
}: {
  stockSymbol: string;
  num_simulations?: number;
  num_days?: number;
}, enabled = true) => {
  return useQuery({
    queryKey: ["varlytics-special-simulation", stockSymbol, num_simulations, num_days],
    queryFn: () => getVarlyticsSpecialSimulation({ stockSymbol, num_simulations, num_days }),
    staleTime: 15 * 60 * 1000, // 15 minutes
    enabled: enabled && stockSymbol.length > 0,
  });
};

