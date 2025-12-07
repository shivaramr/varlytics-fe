import { useQuery } from "@tanstack/react-query";
import { getSearchResults } from "./service";

export const useSearchResults = (query: string, enabled = true) => {
  return useQuery({
    queryKey: ["search-results", query],
    queryFn: () => getSearchResults(query),
    staleTime: 5 * 60 * 1000, // 5 minutes
    enabled: enabled && query.length > 0,
  });
};

