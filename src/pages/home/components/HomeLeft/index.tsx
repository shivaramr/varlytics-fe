import { Box } from "@mui/material";
import MainGraph from "../MainGraph";
import ValueCard from "../ValueCard";
import { useNiftySummary, useNiftyTechnicalRisk } from "@/api/nifty";
import {
  generateCardData,
  getGeneralCards,
  getRiskMetricsCards,
} from "./utils";
import styles from "./style";

const HomeLeft = () => {
  const { data: niftySummary, isLoading: isLoadingSummary } = useNiftySummary();
  const { data: niftyTechnicalRisk, isLoading: isLoadingTechnicalRisk } =
    useNiftyTechnicalRisk();

  const valueCardsData = generateCardData(niftySummary);
  const generalCards = getGeneralCards(niftyTechnicalRisk);
  const riskMetrics = getRiskMetricsCards(niftyTechnicalRisk);

  return (
    <Box sx={styles.main}>
      <Box sx={styles.valueCardsParent}>
        {valueCardsData.map((item) => (
          <ValueCard key={item.label} item={item} />
        ))}
      </Box>
      <Box sx={styles.mainGraph}>
        <MainGraph />
      </Box>
      <Box sx={styles.generalCardsParent}>
        {generalCards.map((item) => (
          <ValueCard key={item.label} item={item} />
        ))}
      </Box>
      <Box sx={styles.riskMetricsCardsParent}>
        {riskMetrics.map((item) => (
          <ValueCard key={item.label} item={item} />
        ))}
      </Box>
    </Box>
  );
};

export default HomeLeft;
