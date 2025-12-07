import { PieChart } from "@mui/x-charts/PieChart";

const dummyData = [
  { label: "Group A", value: 400 },
  { label: "Group B", value: 300 },
  { label: "Group C", value: 300 },
  { label: "Group D", value: 200 },
];

const HalfPieChart = (props: {
  chartData?: Array<{ label: string; value: number }>;
}) => {
  const { chartData } = props;
  const data = chartData && chartData.length ? chartData : dummyData;

  return (
    <PieChart
      series={[
        {
          startAngle: -90,
          endAngle: 90,
          paddingAngle: 5,
          innerRadius: "60%",
          outerRadius: "90%",
          data,
        },
      ]}
      hideLegend
    />
  );
};

export default HalfPieChart;
