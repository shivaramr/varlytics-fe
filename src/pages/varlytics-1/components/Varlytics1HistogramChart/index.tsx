import HistogramChart from "@/components/Charts/HistogramChart";
import { useVarlyticsStates } from "@/contexts/varlytics/varlyticsContext";

const Varlytics1HistogramChart = () => {
  const { state } = useVarlyticsStates();

  const { simulationData } = state;

  return (
    <HistogramChart
      data={simulationData?.chart_data?.histogram_data || []}
      height={360}
      label="Simulation Frequency"
    />
  );
};

export default Varlytics1HistogramChart;
