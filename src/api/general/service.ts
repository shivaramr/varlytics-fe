import { ToastUtils } from "@/hooks/useToast";
import httpClient from "@/constants/httpClient";
import type { StocksResult } from "./general.interface";
import { filterSearchDuplicates } from "./utils";

export async function getSearchResults(query: string) {
  try {
    // Replace all '%' signs (from & equivalent of query) with '%26'
    if (query.includes("&")) {
      query = query.replace(/&/g, "%26");
    }

    const result = await httpClient<StocksResult>(`/search?query=${query}`);

    const filteredResult = filterSearchDuplicates(result);

    return filteredResult;
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to fetch search results";
    ToastUtils.error(errorMessage);
    console.error("Error fetching search results:", error);
    throw error;
  }
}
