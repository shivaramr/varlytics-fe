/* eslint-disable @typescript-eslint/no-explicit-any */

export const getPredictionCardsData =(predictionData:any | null)=>{
    return [
    {
      label: "Predicted Price (Lower Bound)",
      value: `₹${predictionData?.prediction?.lower_bound}`,
    },
    {
      label: "Predicted Price",
      value: `₹${predictionData?.prediction?.predicted_price}`,
    },
    {
      label: "Predicted Price (Upper Bound)",
      value: `₹${predictionData?.prediction?.upper_bound}`,
    },
    {
      label: "Price Change (₹)",
      value: `₹${predictionData?.prediction?.price_change}`,
    },
    {
      label: "Price Change (%)",
      value: predictionData?.prediction?.price_change_percent || "N/A",
    },
    {
      label: "Direction",
      value: predictionData?.prediction?.direction || "N/A",
    },
  ]
}