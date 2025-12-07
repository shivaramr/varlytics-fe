import { ToastUtils } from "@/hooks/useToast";
import httpClient from "@/constants/httpClient";
import type { StockFundamentals } from "./stock.interface";

export async function getStockFundamentals(query: string) {
  try {
    const result = await httpClient<StockFundamentals>(`/stock/${query}`);

    return result;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch stock fundamentals";
    ToastUtils.error(errorMessage);
    console.error("Error fetching stock fundamentals:", error);
    throw error;
  }
}
