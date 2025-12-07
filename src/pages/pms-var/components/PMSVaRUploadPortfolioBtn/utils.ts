import { getSearchResults } from "@/api/general/service";

export const pmsVARParseCSV = (
  csvText: string
): { symbol: string; quantity: number }[] => {
  const lines = csvText.trim().split("\n");
  const headers = lines[0]
    .toLowerCase()
    .split(",")
    .map((h) => h.trim());

  const symbolIndex = headers.indexOf("symbol");
  const quantityIndex = headers.indexOf("quantity");

  if (symbolIndex === -1 || quantityIndex === -1) {
    throw new Error('CSV must contain "symbol" and "quantity" columns');
  }

  return lines.slice(1).reduce<{ symbol: string; quantity: number }[]>((acc, line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return acc; // skip empty lines

    const values = trimmed.split(",").map((v) => v.trim());
    const symbol = values[symbolIndex];
    const quantity = parseFloat(values[quantityIndex]);

    if (!symbol) {
      throw new Error(`Missing symbol at row ${i + 2}`); // +2 accounts for header and 0-based index
    }

    if (isNaN(quantity) || quantity <= 0) {
      throw new Error(
        `Invalid quantity for symbol "${symbol}" at row ${i + 2}`
      );
    }

    acc.push({ symbol, quantity });
    return acc;
  }, []);
};

export const pmsVaRvalidateSymbol = async (
  symbol: string
): Promise<boolean> => {
  try {
    const results = await getSearchResults(symbol);
    // Check if the symbol exactly matches any result
    const exactMatch = results.some(
      (result) => result.symbol === symbol || result.sub_symbol === symbol
    );
    return exactMatch;
  } catch (error) {
    console.error(`Error validating symbol ${symbol}:`, error);
    return false;
  }
};
