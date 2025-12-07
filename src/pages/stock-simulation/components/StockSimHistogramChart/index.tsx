/* eslint-disable @typescript-eslint/no-explicit-any */

import HistogramChart from "@/components/Charts/HistogramChart";

const StockSimHistogramChart = (props: { simulationResult: any }) => {
  const { simulationResult } = props;
  return (
    <HistogramChart
      data={simulationResult?.result?.chart_data?.histogram_data || []}
      height={352}
      label="Simulation Frequency"
    />
  );
};

export default StockSimHistogramChart;
