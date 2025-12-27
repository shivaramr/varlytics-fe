import { Box } from "@mui/material";
import SearchInput from "@/components/SearchInput";
import { useMACDStates } from "@/contexts/macd/macdContext";
import MACDPredictionResult from "../MACDPredictionResults";
import MACDCharts from "../MACDCharts";
import styles from "./style";

const MACDMain = () => {
  const { state, dispatch } = useMACDStates();

  const { macdData, isLoading, error, selectedQuery } = state;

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
      <Box sx={macdData ? styles.contentBox : {}}>
        {isLoading && <p>Loading...</p>}
        {error && <p>Error: {error.message}</p>}
        {!isLoading && macdData && (
          <>
            <h2 style={styles.heading}>MACD for {selectedQuery}</h2>
            <MACDPredictionResult />
            <MACDCharts />
          </>
        )}
      </Box>
    </Box>
  );
};

export default MACDMain;
