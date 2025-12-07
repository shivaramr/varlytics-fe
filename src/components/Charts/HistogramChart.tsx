import { BarChart } from '@mui/x-charts/BarChart';

interface HistogramDataPoint {
  bin: number;
  count: number;
}

interface HistogramChartProps {
  data?: HistogramDataPoint[];
  height?: number;
  label?: string;
}

export default function HistogramChart({ 
  data = [], 
  height = 300,
  label = 'Frequency'
}: HistogramChartProps) {
  // Prepare axes and data
  const xAxis = [
    {
      scaleType: 'band' as const,
      data: data.map((d) => d.bin.toFixed(0)), // Bins as labels (e.g., "2758")
    },
  ];

  const series = [
    {
      data: data.map((d) => d.count),
      label,
    },
  ];

  return (
    <BarChart
      height={height}
      colors={['orange']}
      xAxis={xAxis}
      series={series}
      grid={{ vertical: true }}
    />
  );
}
