import { Alert, Box } from "@mui/material";
import PredictionValueCard from "../PredictionValueCard";
import { useProphetOverviewStates } from "@/contexts/prophetOverview/prophetOverviewContext";
import ProphetOverviewLineChart from "../ProphetOverviewLineChart";
import { getPredictionCardsData } from "./utils";
import styles from "./style";

const PredictedResults = () => {
  const { state } = useProphetOverviewStates();

  const { selectedQuery, predictionData } = state;

  const mapData = getPredictionCardsData(predictionData);

  return (
    <Box sx={styles.main}>
      <h2 style={styles.heading}>Price Prediction for {selectedQuery}</h2>
      <Alert severity="info">{predictionData?.disclaimer}</Alert>
      <Box sx={styles.cardsParent}>
        {mapData.map(({ label, value }) => (
          <PredictionValueCard key={label} label={label} value={value} />
        ))}
      </Box>
      <ProphetOverviewLineChart />
    </Box>
  );
};

export default PredictedResults;
