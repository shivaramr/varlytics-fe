import { Box } from "@mui/material";
import { LineChart } from "@mui/x-charts";
import { useNiftySummary } from "@/api/nifty";
import { getColor } from "./utils";
import styles from "./style";

const MainGraph = () => {
  const { data: niftySummary } = useNiftySummary();

  const graphData = niftySummary?.historical_data.sample_recent || [];

  // Filter out weekends (Saturday = 6, Sunday = 0)
  const filteredData = graphData.filter((item) => {
    const date = new Date(item.date);
    const day = date.getDay();
    return day !== 0 && day !== 6; // Exclude Sunday (0) and Saturday (6)
  });

  const xAxisData = filteredData.map((item) => new Date(item.date));
  const seriesData = filteredData.map((item) => item.close);
  const isDateAxis = xAxisData.length > 0 && xAxisData[0] instanceof Date;
  const color = getColor(graphData);

  return (
    <Box sx={styles.main}>
      <LineChart
        xAxis={[
          {
            data: xAxisData,
            ...(isDateAxis && {
              scaleType: "time",
              valueFormatter: (date: Date) => {
                const day = date.getDate().toString().padStart(2, "0");
                const month = (date.getMonth() + 1).toString().padStart(2, "0");
                const year = date.getFullYear().toString().padStart(2, "0");
                return `${day}/${month}/${year}`;
              },
            }),
          },
        ]}
        series={[
          {
            data: seriesData,
            showMark: false,
            label: "Nifty 50",
            color
          },
        ]}
        yAxis={[
          {
            valueFormatter: (value: number) =>
              value.toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
            width: 66,
          },
        ]}
        height={468}
        grid={{ vertical: true, horizontal: true }}
        sx={{
        '& .MuiLineElement-root': {
          boxShadow: '2px 2px 5px rgba(0, 0, 0, 0.3)',
        },
      }}
      />
    </Box>
  );
};

export default MainGraph;
