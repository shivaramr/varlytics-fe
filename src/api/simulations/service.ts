import { ToastUtils } from "@/hooks/useToast";
import httpClient from "@/constants/httpClient";
import type {
  ForecastSimulation,
  SimulationMetadata,
  SimulationResult,
} from "./simulations.interface";

export async function getAllSimulationResults({
  stockSymbol,
  num_simulations = 1000,
  num_days = 252,
  optimized = true,
}: {
  stockSymbol: string;
  num_simulations?: number;
  num_days?: number;
  optimized?: boolean;
}) {
  try {
    ToastUtils.info("This might take some time...");
    const query = `/simulations/${stockSymbol}/all?num_simulations=${num_simulations}&num_days=${num_days}&optimized=${optimized}`;

    const result = await httpClient<ForecastSimulation>(query);

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch all simulation results";
    ToastUtils.error(errorMessage);
    console.error("Simulation fetch error:", error);
    throw error;
  }
}

export async function getAvailableSimulations() {
  try {
    const result = await httpClient<SimulationMetadata>(
      "/simulations/available"
    );

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch available simulations";
    ToastUtils.error(errorMessage);
    console.error({ error });
    throw error;
  }
}

export async function runSpecificSimulation({
  stockSymbol,
  simulation_type,
  num_simulations = 1000,
  num_days = 252,
  optimized = true,
}: {
  stockSymbol: string;
  simulation_type: string;
  num_simulations?: number;
  num_days?: number;
  optimized?: boolean;
}) {
  try {
    ToastUtils.info("This might take some time...");

    const query = `/simulations/${stockSymbol}/${simulation_type}?num_simulations=${num_simulations}&num_days=${num_days}&optimized=${optimized}`;

    const result = await httpClient<SimulationResult>(query);

    ToastUtils.success("Generated simulation successfully!");

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to run simulation";
    ToastUtils.error(errorMessage);
    console.error({ error });
    throw error;
  }
}
