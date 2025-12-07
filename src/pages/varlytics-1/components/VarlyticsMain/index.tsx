import { Box } from "@mui/material";
import SearchInput from "@/components/SearchInput";
import { useVarlyticsStates } from "@/contexts/varlytics/varlyticsContext";
import VarlyticsResults from "../VarlyticsResults";
import styles from "./style";

const VarlyticsMain = () => {
  const { state, dispatch } = useVarlyticsStates();

  const { simulationData, isLoading, error } = state;

  return (
    <Box sx={styles.main}>
      <SearchInput
        onResultSelect={(val) => {
          dispatch({
            type: "SET_SELECTED_QUERY",
            payload: val.sub_symbol || val.symbol,
          });
        }}
      />
      {isLoading && <p>Loading simulation...</p>}
      {error && <p>Error: {error.message}</p>}
      {simulationData && <VarlyticsResults />}
    </Box>
  );
};

export default VarlyticsMain;

