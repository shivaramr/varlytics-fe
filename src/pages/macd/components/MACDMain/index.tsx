import { useMemo } from "react";
import { Alert, Box } from "@mui/material";
import SearchInput from "@/components/SearchInput";
import { useMACDStates } from "@/contexts/macd/macdContext";
import {
  BarPlot,
  ChartContainer,
  ChartsGrid,
  ChartsLegend,
  ChartsXAxis,
  ChartsYAxis,
  LinePlot,
} from "@mui/x-charts";
import { get } from "@/utils/get";
import styles from "../../style";

const MACDMain = () => {
  const { state, dispatch } = useMACDStates();

  const { macdData, isLoading, error, selectedQuery } = state;

  const processedData = useMemo(() => {
    if (!get(macdData, "dates.length")) return [];

    const newArr = new Array(macdData.dates.length).fill(null);
    if (macdData) {
      return newArr.reduce((acc, _, idx) => {
        const newObj = {
          histogramVal: macdData.histogram[idx],
          macdVal: macdData.macd[idx],
          signalVal: macdData.signal[idx],
          date: macdData.dates[idx],
        };
        return [...acc, newObj];
      }, []);
    }
    return [{ histogramVal: 0, macdVal: 0, signalVal: 0, date: "Oct" }];
  }, [macdData]);

  const visibleData = useMemo(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return processedData.slice(-60).map((d: any) => ({
      ...d,
      histogramPositive: d.histogramVal >= 0 ? d.histogramVal : null,
      histogramNegative: d.histogramVal < 0 ? d.histogramVal : null,
    }));
  }, [processedData]);

  const macdResult = useMemo(() => {
    if (!processedData.length) return null;

    // Take last 3 candles for confirmation
    const last = processedData.at(-1);
    const prev = processedData.at(-2);
    const prev2 = processedData.at(-3);

    if (!last || !prev || !prev2) return null;

    const { macdVal, signalVal, histogramVal } = last;

    let score = 0;
    const reasons: string[] = [];

    // 1️⃣ MACD vs Signal
    if (macdVal > signalVal) {
      score += 2;
      reasons.push("MACD above Signal");
    } else if (macdVal < signalVal) {
      score -= 2;
      reasons.push("MACD below Signal");
    }

    // 2️⃣ Histogram momentum
    if (histogramVal > prev.histogramVal) {
      score += 1;
      reasons.push("Histogram rising");
    } else if (histogramVal < prev.histogramVal) {
      score -= 1;
      reasons.push("Histogram falling");
    }

    // 3️⃣ Zero line context
    if (macdVal > 0 && signalVal > 0) {
      score += 1;
      reasons.push("Above zero line");
    } else if (macdVal < 0 && signalVal < 0) {
      score -= 1;
      reasons.push("Below zero line");
    }

    // 🧠 Final classification
    if (score >= 3) {
      return {
        trend: "BULLISH",
        strength: "STRONG",
        reason: reasons.join(", "),
      };
    }

    if (score === 2) {
      return {
        trend: "BULLISH",
        strength: "MODERATE",
        reason: reasons.join(", "),
      };
    }

    if (score <= -3) {
      return {
        trend: "BEARISH",
        strength: "STRONG",
        reason: reasons.join(", "),
      };
    }

    if (score === -2) {
      return {
        trend: "BEARISH",
        strength: "MODERATE",
        reason: reasons.join(", "),
      };
    }

    return {
      trend: "NEUTRAL",
      strength: "WEAK",
      reason: "No clear MACD direction",
    };
  }, [processedData]);

  return (
    <Box style={styles.main}>
      <SearchInput
        onResultSelect={(val) => {
          dispatch({
            type: "SET_SELECTED_QUERY",
            payload: val.sub_symbol || val.symbol,
          });
        }}
      />
      <Box
        sx={{
          paddingBlock: 2,
          border: "1px solid #ccc",
          borderRadius: "5px",
          padding: "1rem",
          gap: "0.5rem",
        }}
      >
        {isLoading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {!isLoading && macdData && (
          <>
            <h2 style={{ marginBlock: 0 }}>Price Prediction for {selectedQuery}</h2>
            {macdResult && (
              <Alert
                sx={{ marginBlock: 1 }}
                severity={
                  macdResult.trend === "BULLISH" && macdResult.strength === "STRONG"
                    ? "success"
                    : macdResult.trend === "BEARISH" && macdResult.strength === "STRONG"
                    ? "error"
                    : macdResult.trend === "NEUTRAL"
                    ? "info"
                    : "warning"
                }
              >
                <strong>{macdResult.trend}</strong> ({macdResult.strength}) — {macdResult.reason}
              </Alert>
            )}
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
            </ChartContainer>
          </>
        )}
      </Box>
    </Box>
  );
};

export default MACDMain;
