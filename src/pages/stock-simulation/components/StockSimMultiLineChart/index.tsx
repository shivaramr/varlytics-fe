/* eslint-disable @typescript-eslint/no-explicit-any */
import MultiLineChart from "@/components/Charts/MultiLineChart";

const StockSimMultiLineChart = (props: { simulationResult: any }) => {
  const { simulationResult } = props;
  return (
    <MultiLineChart
      data={simulationResult?.result?.chart_data?.line_chart_data ?? []}
      height={352}
      label="Simulation Paths"
    />
  );
};

export default StockSimMultiLineChart;
