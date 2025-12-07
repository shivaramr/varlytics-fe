import { ToastUtils } from "@/hooks/useToast";
import httpClient from "@/constants/httpClient";
import type {
  NiftyEventsSentiment,
  NiftyMarketOverview,
  NiftySummary,
  NiftyTechnicalRisk,
} from "./nifty.interface";

export async function getNiftySummary() {
  try {
    const result = await httpClient<NiftySummary>("/nifty/summary-performance");
    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch Nifty summary";
    ToastUtils.error(errorMessage);
    console.error({ error });
    throw error;
  }
}

export async function getNiftyTechnicalRisk() {
  try {
    const result = await httpClient<NiftyTechnicalRisk>(
      "/nifty/technical-risk"
    );
    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch Nifty technical risk";
    ToastUtils.error(errorMessage);
    console.error({ error });
    throw error;
  }
}

export async function getNiftyMarketOverview() {
  try {
    const result = await httpClient<NiftyMarketOverview>(
      "/nifty/market-overview"
    );
    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch Nifty market overview";
    ToastUtils.error(errorMessage);
    console.error({ error });
    throw error;
  }
}

export async function getNiftyEventsSentiment() {
  try {
    const result = await httpClient<NiftyEventsSentiment>(
      "/nifty/events-sentiment"
    );
    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch Nifty events sentiment";
    ToastUtils.error(errorMessage);
    console.error({ error });
    throw error;
  }
}
