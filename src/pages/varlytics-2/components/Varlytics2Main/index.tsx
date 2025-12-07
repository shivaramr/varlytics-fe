import { Box } from "@mui/material";
import SearchInput from "@/components/SearchInput";
import { useVarlytics2States } from "@/contexts/varlytics2/varlytics2Context";
import Varlytics2Results from "../Varlytics2Results";
import styles from "./style";

const Varlytics2Main = () => {
  const { state, dispatch } = useVarlytics2States();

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
      {simulationData && <Varlytics2Results />}
    </Box>
  );
};

export default Varlytics2Main;

