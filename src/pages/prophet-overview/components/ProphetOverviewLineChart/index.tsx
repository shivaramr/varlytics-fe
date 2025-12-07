/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import { LineChart } from "@mui/x-charts";
import { useProphetOverviewStates } from "@/contexts/prophetOverview/prophetOverviewContext";
import styles from "./style";

const ProphetOverviewLineChart = () => {
  const { state } = useProphetOverviewStates();

  const { predictionData } = state;

  const presentData = predictionData?.forecast_data || [];
  const xLabels = presentData.map((item: any) => item.date);
  const preditctedData = presentData.map((item: any) => item.predicted_price);
  const lowerBoundData = presentData.map((item: any) => item.lower_bound);
  const upperBoundData = presentData.map((item: any) => item.upper_bound);

  return (
    <Box style={styles.main}>
      <LineChart
        series={[
          { data: upperBoundData, label: "Upper Bound", color: "green" },
          {
            data: preditctedData,
            label: "Predicted Data",
            color: "orange",
          },
          { data: lowerBoundData, label: "Lower Bound", color: "red" },
        ]}
        xAxis={[{ scaleType: "point", data: xLabels }]}
        yAxis={[{ width: 50 }]}
        height={500}
      />
    </Box>
  );
};

export default ProphetOverviewLineChart;
