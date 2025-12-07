import MultiLineChart from "@/components/Charts/MultiLineChart";
import { useVarlyticsStates } from "@/contexts/varlytics/varlyticsContext";

const Varlytics1MultilineChart = () => {
  const { state } = useVarlyticsStates();

  const { simulationData } = state;

  return (
    <MultiLineChart
      data={simulationData?.chart_data?.line_chart_data ?? []}
      height={360}
      label="Simulation Paths"
    />
  );
};

export default Varlytics1MultilineChart;
