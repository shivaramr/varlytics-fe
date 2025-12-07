import { Box } from "@mui/material";
import StockValueCard from "../StockValueCard";
import StockGuageCard from "../StockGuageCard";
import { useStockFundamentalsStates } from "@/contexts/stockFundamentals/stockFundamentalsContext";
import { getStockFieldsData, getGaugeData } from "./utils";
import styles from "./style";

const StockFundamentalsResults = () => {
  const { state } = useStockFundamentalsStates();

  const { selectedQuery, stockData } = state;

  const fieldsData = getStockFieldsData(stockData);
  const gaugeData = getGaugeData(stockData);

  return (
    <Box sx={styles.main}>
      <h2 style={styles.heading}>Fundamentals of {selectedQuery}</h2>
      <StockGuageCard
        hereValue={gaugeData.hereValue}
        item={gaugeData.item}
      />
      <Box sx={styles.cardsParent}>
        {fieldsData.map((field) => (
          <StockValueCard key={field.label} label={field.label} value={field.value} />
        ))}
      </Box>
    </Box>
  );
};

export default StockFundamentalsResults;

