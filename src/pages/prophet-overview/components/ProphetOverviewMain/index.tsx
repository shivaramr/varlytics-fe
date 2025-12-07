import { Box } from "@mui/material";
import SearchInput from "@/components/SearchInput";
import { useProphetOverviewStates } from "@/contexts/prophetOverview/prophetOverviewContext";
import { PredictionResults } from "..";
import styles from "./style";

const ProphetOverviewMain = () => {
  const { state, dispatch } = useProphetOverviewStates();

  const { predictionData, isLoading, error } = state;

  return (
    <Box style={styles.main}>
      <SearchInput
        // onChange={(val) => {
        //   if (!val) {
        //     dispatch({ type: 'SET_SELECTED_QUERY', payload: '' });
        //   }
        // }}
        onResultSelect={(val) => {
          dispatch({
            type: "SET_SELECTED_QUERY",
            payload: val.sub_symbol || val.symbol,
          });
        }}
      />
      {isLoading && <p>Loading prediction...</p>}
      {error && <p>Error: {error.message}</p>}
      {predictionData && <PredictionResults />}
    </Box>
  );
};

export default ProphetOverviewMain;
