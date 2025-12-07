import { Box } from "@mui/material";
import SearchInput from "@/components/SearchInput";
import { useStockFundamentalsStates } from "@/contexts/stockFundamentals/stockFundamentalsContext";
import { StockFundamentalsResults } from "..";
import styles from "./style";

const StockFundamentalsMain = () => {
  const { state, dispatch } = useStockFundamentalsStates();

  const { stockData, isLoading, error } = state;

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
      {isLoading && <p>Loading...</p>}
      {error && <p>Error: {error.message}</p>}
      {stockData && <StockFundamentalsResults />}
    </Box>
  );
};

export default StockFundamentalsMain;

