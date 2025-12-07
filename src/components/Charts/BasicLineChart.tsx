/* eslint-disable @typescript-eslint/no-explicit-any */
import { LineChart } from '@mui/x-charts/LineChart';

type BasicLineChartProps = {
  xAxis?: any[];      // optional
  yAxis?: number[];   // optional
};

export default function BasicLineChart({
  xAxis = [1, 2, 3, 5, 8, 10],
  yAxis = [2, 5.5, 2, 8.5, 1.5, 5],
}: BasicLineChartProps) {
  const isDateAxis = xAxis.length > 0 && xAxis[0] instanceof Date;

  return (
    <div style={{ width: '100%', overflow: 'visible' }}>
      <LineChart
        xAxis={[
          {
            data: xAxis,
            ...(isDateAxis && {
              scaleType: 'time',
              valueFormatter: (date: Date) => {
                const day = date.getDate().toString().padStart(2, '0');
                const month = (date.getMonth() + 1).toString().padStart(2, '0');
                const year = (date.getFullYear()).toString().padStart(2, '0');
                return `${day}/${month}/${year}`;
              },
            }),
          },
        ]}
        series={[
          {
            data: yAxis,
          },
        ]}
        yAxis={[
          {
            valueFormatter: (value: number) =>
              value.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
              width: 66
          },
        ]}
        height={600}
      />
    </div>
  );
}
