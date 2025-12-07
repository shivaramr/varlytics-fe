/* eslint-disable @typescript-eslint/no-explicit-any */
import { Box } from "@mui/material";
import { useVarlytics2States } from "@/contexts/varlytics2/varlytics2Context";
import {
  GeneralCard,
  DescriptionCard,
  Varlytics2MultiLineChart,
  Varlytics2HistogramChart,
} from "..";
import { getNumValueCardsData, getGeneralCardsData } from "./utils";
import styles from "./style";

const Varlytics2Results = () => {
  const { state } = useVarlytics2States();
  const { simulationData } = state;

  const numValueCards = getNumValueCardsData(simulationData);
  const generalCards = getGeneralCardsData(simulationData);

  return (
    <Box sx={styles.main}>
      <Box sx={styles.chartsContainer}>
        <Box sx={styles.chartBox} inert>
          <h3 style={styles.chartTitle}>Simulation Paths</h3>
          <Varlytics2MultiLineChart />
        </Box>
        <Box sx={styles.chartBox}>
          <Varlytics2HistogramChart />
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

export default Varlytics2Results;
