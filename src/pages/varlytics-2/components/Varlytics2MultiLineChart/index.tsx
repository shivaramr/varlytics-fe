import MultiLineChart from "@/components/Charts/MultiLineChart";
import { useVarlytics2States } from "@/contexts/varlytics2/varlytics2Context";

const Varlytics2MultiLineChart = () => {
  const { state } = useVarlytics2States();

  const { simulationData } = state;

  return (
    <MultiLineChart
      data={simulationData?.chart_data?.line_chart_data ?? []}
      height={360}
      label="Simulation Paths"
    />
  );
};

export default Varlytics2MultiLineChart;
