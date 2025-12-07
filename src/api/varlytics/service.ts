import { ToastUtils } from "@/hooks/useToast";
import httpClient from "@/constants/httpClient";
import type { VarlyticsGeneralResponse } from "./varlytics.interface";
import { decodeCompressedChartData } from "@/utils";

export async function getVarlyticsSimulation({
  stockSymbol,
  num_simulations = 10000,
  num_days = 252 * 3,
}: {
  stockSymbol: string;
  num_simulations?: number;
  num_days?: number;
}) {
  try {
    const query = `/varlytics-special/monte-carlo/${stockSymbol}?num_simulations=${num_simulations}&num_days=${num_days}`;

    ToastUtils.info(
      "Varlytics simulation is an intensive process run following several conditions, it might take some time..."
    );

    const result = await httpClient<VarlyticsGeneralResponse>(query);

    const compressedData = result.compressed_chart_data;
    const decodedData = decodeCompressedChartData(compressedData);

    ToastUtils.success("Varlytics simulation completed successfully!");

    return { ...result, chart_data: decodedData };
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Failed to fetch Varlytics Monte Carlo simulation";
    ToastUtils.error(errorMessage);
    console.error("Simulation fetch error:", error);
    throw error;
  }
}

export async function getVarlyticsSpecialSimulation({
  stockSymbol,
  num_simulations = 10000,
  num_days = 252 * 3,
}: {
  stockSymbol: string;
  num_simulations?: number;
  num_days?: number;
}) {
  try {
    const query = `/varlytics-special/egarch-skewed-t/${stockSymbol}?num_simulations=${num_simulations}&num_days=${num_days}`;

    ToastUtils.info(
      "Varlytics Special simulation is a highly intensive process run following several conditions, it might take some time..."
    );

    const result = await httpClient<VarlyticsGeneralResponse>(query);

    const compressedData = result.compressed_chart_data;
    const decodedData = decodeCompressedChartData(compressedData);

    ToastUtils.success("Varlytics simulation completed successfully!");

    return { ...result, chart_data: decodedData };
  } catch (error) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "Failed to fetch Varlytics E-GARCH simulation";
    ToastUtils.error(errorMessage);
    console.error("Simulation fetch error:", error);
    throw error;
  }
}
