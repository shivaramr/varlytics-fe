import { ToastUtils } from "@/hooks/useToast";
import httpClient from "@/constants/httpClient";
import type { DetailedProphetForecastAnalysis, ProphetForecastAnalysis } from "./prophet.interface";

export async function getPricePrediction({ query, forecast_days = 30 }: { query: string; forecast_days?: number }) {
  try {
    const result = await httpClient<ProphetForecastAnalysis>(`/prediction/prophet/${query}?forecast_days=${forecast_days}`);

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch price prediction";
    ToastUtils.error(errorMessage);
    console.error("Error fetching prophet forecast analysis:", error);
    throw error;
  }
}

export async function getDetailedPricePrediction({ query, forecast_days = 30 }: { query: string; forecast_days?: number }) {
  try {
    const result = await httpClient<DetailedProphetForecastAnalysis>(`/prediction/prophet/${query}/detailed?forecast_days=${forecast_days}`);

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch detailed price prediction";
    ToastUtils.error(errorMessage);
    console.error("Error fetching detailed prophet forecast analysis:", error);
    throw error;
  }
}