import type { StockItem } from "./general.interface";

export function filterSearchDuplicates(data: StockItem[]): StockItem[] {
  // Step 1: Sort data so that items without sub_symbol come first
  const sortedData = [...data].sort((a, b) => {
    const aHasSub = !!a.sub_symbol;
    const bHasSub = !!b.sub_symbol;
    return Number(bHasSub) - Number(aHasSub); // false (0) comes before true (1)
  });

  // Step 2: Collect all sub_symbols from the sorted data
  const subSymbols = sortedData.reduce<Set<string>>((set, item) => {
    if (item.sub_symbol) {
      set.add(item.sub_symbol);
    }
    return set;
  }, new Set());

  // Step 3: Filter out items whose symbol matches any sub_symbol
  return sortedData.filter((item) => !subSymbols.has(item.symbol));
}