import { LineChart } from '@mui/x-charts/LineChart';
import type { ChartLinePoint } from '@/api/simulations/simulations.interface';

interface MultiLineChartProps {
  data: ChartLinePoint[];
  height?: number;
  label?: string;
}

export default function MultiLineChart({ 
  data = [], 
  height = 400,
  // label = "Line Chart"
}: MultiLineChartProps) {
  // If no data, show empty chart
  if (!data || data.length === 0) {
    return (
      <div style={{ 
        height, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        color: '#999'
      }}>
        No data available
      </div>
    );
  }

  // Dynamically extract y-keys
  const yKeys = Object.keys(data[0]).filter((key) => key !== 'x') as Array<keyof Omit<ChartLinePoint, 'x'>>;

  // Generate the series array
  const series = yKeys.map((key) => ({
    data: data.map((item) => item[key] as number),
    showMark: false, // Hide markers for cleaner look with many lines
  }));

  // x-axis config
  const xAxis = [
    {
      data: data.map((item) => item.x),
      // label: 'Days',
    },
  ];

  return (
    <LineChart
      height={height}
      series={series}
      xAxis={xAxis}
      // margin={{ top: 20, bottom: 50, left: 70, right: 20 }}
      disableAxisListener
    />
  );
}
