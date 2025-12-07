/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import { useVarlyticsStates } from "@/contexts/varlytics/varlyticsContext";
import {
  GeneralCard,
  DescriptionCard,
  Varlytics1MultiLineChart,
  Varlytics1HistogramChart,
} from "..";
import { getNumValueCardsData, getGeneralCardsData } from "./utils";
import styles from "./style";

const VarlyticsResults = () => {
  const { state } = useVarlyticsStates();

  const { simulationData } = state;

  const numValueCards = getNumValueCardsData(simulationData);
  const generalCards = getGeneralCardsData(simulationData);

  return (
    <Box sx={styles.main}>
      <Box sx={styles.chartsContainer}>
        <Box sx={styles.chartBox} inert>
          <h3 style={styles.chartTitle}>Simulation Paths</h3>
          <Varlytics1MultiLineChart />
        </Box>
        <Box sx={styles.chartBox}>
          <Varlytics1HistogramChart />
        </Box>
      </Box>

      <Box sx={styles.numValueCardsContainer}>
        {numValueCards.map((item) => (
          <GeneralCard key={item.name} item={item} />
        ))}
      </Box>

      <Box sx={styles.generalCardsContainer}>
        {generalCards.map((item) => (
          <GeneralCard key={item.name} item={item} />
        ))}
      </Box>

      <Box sx={styles.descriptionsContainer}>
        {simulationData?.final_inference.map((item: any) => (
          <DescriptionCard key={item?.description} item={item} />
        ))}
      </Box>
    </Box>
  );
};

export default VarlyticsResults;
