import { Box, Paper } from "@mui/material";
import { PMSVaRProvider } from "@/contexts/pmsVaR/pmsVaRProvider";
import { PMSVaRTable, VaRResultsCard } from "./components";
import styles from "./style";

const PMSVaR = () => {
  return (
    <PMSVaRProvider>
      <h2 style={styles.heading}> 📈 Portfolio VaR Calculator </h2>
      <Box sx={styles.mainBox}>
        <Paper elevation={3} sx={styles.paper1}>
          <PMSVaRTable />
        </Paper>
        <Paper elevation={3} sx={styles.paper2}>
          <VaRResultsCard />
        </Paper>
      </Box>
    </PMSVaRProvider>
  );
};

export default PMSVaR;
