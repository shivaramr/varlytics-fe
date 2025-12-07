import type { Sample_recent } from "@/api/nifty/nifty.interface";

export const getColor = (graphData: Sample_recent | []) => {
  const last = graphData[graphData.length - 1];
  const first = graphData[0];

  return first > last ? "red" : "green";
};
