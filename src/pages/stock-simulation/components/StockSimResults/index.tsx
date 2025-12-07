import { Box } from "@mui/material";
import { StockSimHistogramChart, StockSimMultiLineChart, TextCard } from "..";
import { getStockSimTestCols } from "./utils";
import type { StockSimResultsProps } from "./StockSimResults.interface";
import styles from "./style";

const StockSimResults = ({
  simulationResult,
  selected,
}: StockSimResultsProps) => {
  const textCols = getStockSimTestCols(simulationResult);

  return (
    <>
      <Box sx={styles.mainParent}>
        <h2 style={styles.h2}>
          Results of {selected.stockSymbol} with {selected.simulationType}{" "}
          simulation
        </h2>
      </Box>
      <Box sx={styles.main}>
        <Box sx={styles.chartsContainer}>
          <Box sx={styles.chartBox} inert>
            <h3 style={styles.chartTitle}>Simulation Paths</h3>
            <StockSimMultiLineChart simulationResult={simulationResult} />
          </Box>
          <Box sx={styles.chartBox}>
            <StockSimHistogramChart simulationResult={simulationResult} />
          </Box>
        </Box>
        <Box sx={styles.cardsContainer}>
          {textCols.map((item) => (
            <TextCard key={item.name} item={item} />
          ))}
        </Box>
      </Box>
    </>
  );
};

export default StockSimResults;
