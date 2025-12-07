import HistogramChart from "@/components/Charts/HistogramChart";
import { useVarlytics2States } from "@/contexts/varlytics2/varlytics2Context";

const Varlytics2HistogramChart = () => {
  const { state } = useVarlytics2States();

  const { simulationData } = state;

  return (
    <HistogramChart
      data={simulationData?.chart_data?.histogram_data || []}
      height={360}
      label="Simulation Frequency"
    />
  );
};

export default Varlytics2HistogramChart;
