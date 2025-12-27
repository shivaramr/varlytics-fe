import { useMemo } from "react";
import {
  BarPlot,
  ChartContainer,
  ChartsGrid,
  ChartsLegend,
  ChartsTooltip,
  ChartsXAxis,
  ChartsYAxis,
  LinePlot,
} from "@mui/x-charts";
import { useMACDStates } from "@/contexts/macd/macdContext";

const MACDCharts = () => {
  const { state } = useMACDStates();

  const { processedData } = state;

  const visibleData = useMemo(() => {
    if (!processedData) return [];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return processedData.slice(-60).map((d: any) => ({
      ...d,
      histogramPositive: d.histogramVal >= 0 ? d.histogramVal : null,
      histogramNegative: d.histogramVal < 0 ? d.histogramVal : null,
    }));
  }, [processedData]);

  return (
    <>
      <ChartContainer
        dataset={visibleData}
        height={332}
        xAxis={[{ scaleType: "band", dataKey: "date" }]}
        yAxis={[{ id: "histAxis" }]}
        series={[
          {
            type: "bar",
            dataKey: "histogramPositive",
            label: "Histogram +",
            color: "#4caf50",
          },
          {
            type: "bar",
            dataKey: "histogramNegative",
            label: "Histogram -",
            color: "#f44336",
          },
        ]}
      >
        <ChartsGrid vertical horizontal />
        <BarPlot />
        <ChartsXAxis />
        <ChartsYAxis axisId="histAxis" />
        <ChartsLegend />
        <ChartsTooltip trigger="axis" />
      </ChartContainer>

      <ChartContainer
        dataset={visibleData}
        height={332}
        xAxis={[{ scaleType: "band", dataKey: "date" }]}
        yAxis={[{ id: "lineAxis" }]}
        series={[
          {
            type: "line",
            dataKey: "macdVal",
            label: "MACD",
            color: "#f28e2c",
          },
          {
            type: "line",
            dataKey: "signalVal",
            label: "Signal",
            color: "#1976d2",
          },
        ]}
      >
        <ChartsGrid vertical horizontal />
        <LinePlot />
        <ChartsXAxis />
        <ChartsYAxis axisId="lineAxis" />
        <ChartsLegend />
        <ChartsTooltip trigger="axis" />
      </ChartContainer>
    </>
  );
};

export default MACDCharts;
