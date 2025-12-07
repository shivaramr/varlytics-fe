/* eslint-disable @typescript-eslint/no-explicit-any */

export const getStockFieldsData = (data: any | null) => {
  return [
    {
      label: "Name",
      value: data?.longName,
    },
    { label: "Sector", value: data?.sector },
    { label: "Industry", value: data?.industry },
    {
      label: "Market Cap",
      value: `₹${data?.marketCap}`,
    },
    { label: "Date", value: new Date().toLocaleDateString() },
    { label: "Previous Close", value: `₹${data?.previousClose}` },
    {
      label: "Day High",
      value: `₹${data?.dayHigh}`,
    },
    {
      label: "Day Low",
      value: `₹${data?.dayLow}`,
    },
    { label: "Dividend Yield", value: `${data?.dividendYield || 0}%` },
    { label: "Beta", value: data?.beta },
    {
      label: "PE Ratio (Trailing)",
      value: (data?.trailingPE || 0).toFixed(2),
    },
    {
      label: "PE Ratio (Forward)",
      value: (data?.forwardPE || 0).toFixed(2),
    },
  ];
};

export const getGaugeData = (data: any | null) => {
  const hereValue = data
    ? (data.fiftyTwoWeekLow / data.fiftyTwoWeekHigh) * 100
    : 0;
  const fiftyTwoWeekHigh = data?.fiftyTwoWeekHigh || 100;
  const fiftyTwoWeekLow = data?.fiftyTwoWeekLow || 0;
  const currentValue = data?.open || 0;

  return {
    hereValue,
    item: {
      value: currentValue,
      valueMax: fiftyTwoWeekHigh,
      low: fiftyTwoWeekLow,
      high: fiftyTwoWeekHigh,
    },
  };
};

