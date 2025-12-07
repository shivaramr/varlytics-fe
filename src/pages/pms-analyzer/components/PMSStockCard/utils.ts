import type { PMSStockCardData } from "./PMSStockCard.interface";

export const getPMSStockDetailsArr = (data: PMSStockCardData) => {
    return [
    {
      name: "Quantity",
      value: data.quantity,
    },
    {
      name: "Current Price",
      value: `₹${data.current_price.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
    },
    {
      name: "Value",
      value: `₹${data.value.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`,
    },
  ];
}