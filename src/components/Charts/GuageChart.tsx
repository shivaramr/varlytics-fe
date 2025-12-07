import { Gauge } from "@mui/x-charts";
import type { ReactNode } from "react";

interface GuageChartProps {
  value?: number;
  valueMax?: number;
}

const GuageChart = (props: GuageChartProps): ReactNode => {
  const value: number = props.value || 50;  
  
  return (
    <Gauge
      value={value}
      startAngle={-110}
      endAngle={110}
      sx={{
        ["& .MuiGauge-valueText"]: {
          fontSize: 36,
          transform: "translate(0px, 0px)",
        },
      }}
      text={({ value }) => `${value}`}
    />
  );
};

export default GuageChart;
