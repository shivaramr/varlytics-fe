/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { BarChart } from "@mui/x-charts";
import SearchInput from "@/components/SearchInput";
import { useDetailedPricePrediction } from "@/api/prophet";
import BasicLineChart from "@/components/Charts/BasicLineChart";

const ProphetDetailed = () => {
  const [selectedQuery, setSelectedQuery] = useState<string>("");

  const { data, isLoading, error } = useDetailedPricePrediction(
    { query: selectedQuery, forecast_days: 30 },
    selectedQuery.length > 0
  );

  const xAxis =
    data?.trend_analysis?.map((point: any) => new Date(point.date)) || [];
  const yAxisMain =
    data?.trend_analysis?.map((point: any) => Number(point.trend)) || [];
  const yAxisWeekly =
    data?.trend_analysis?.map((point: any) => Number(point.weekly_effect)) ||
    [];
  const yAxisYearly =
    data?.trend_analysis?.map((point: any) => Number(point.yearly_effect)) ||
    [];

  const colorY = "piecewise"; // 'continuous' | 'piecewise' | undefined
  return (
    <div style={{ padding: "1rem" }}>
      <SearchInput
        // onChange={(val) => {
        //   if (!val) {
        //     setSelectedQuery("");
        //   }
        // }}
        onResultSelect={(val) => {
          setSelectedQuery(val.sub_symbol || val.symbol);
        }}
      />
      {isLoading && <p>Loading prediction...</p>}
      {error && <p>Error: {error.message}</p>}
      {data && (
        <div>
          <h2>Trend Prediction for {selectedQuery}</h2>
          <div style={{ display: "flex", gap: "1rem" }}>
            <div
              style={{
                flex: 2,
                border: "1px solid #d5d5d5",
                borderRadius: "0.5rem",
                padding: "1rem",
              }}
            >
              <BasicLineChart xAxis={xAxis} yAxis={yAxisMain} />
            </div>
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "8px",
              }}
            >
              {[1, 2].map((item) => (
                <div
                  key={item}
                  style={{
                    border: "1px solid #d5d5d5",
                    borderRadius: "0.5rem",
                    padding: "1rem",
                  }}
                >
                  {item === 1 ? <h3>Weekly Effect</h3> : <h3>Yearly Effect</h3>}
                  <BarChart
                    height={300}
                    grid={{ horizontal: true }}
                    series={[{ data: item === 1 ? yAxisWeekly : yAxisYearly }]}
                    yAxis={[
                      {
                        colorMap:
                          // (colorY === 'continuous' && {
                          //   type: 'continuous',
                          //   min: -10,
                          //   max: 10,
                          //   color: ['red', 'green'],
                          // }) ||
                          (colorY === "piecewise" && {
                            type: "piecewise",
                            thresholds: [0],
                            colors: ["red", "green"],
                          }) ||
                          undefined,
                      },
                    ]}
                    xAxis={[
                      {
                        data: xAxis,
                        scaleType: "band",
                        valueFormatter: (value: Date) =>
                          value.toLocaleDateString(),
                      },
                    ]}
                    margin={{ left: 0 }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProphetDetailed;
