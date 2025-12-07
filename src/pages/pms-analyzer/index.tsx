import { Box, Paper } from "@mui/material";
import { PMSAnalyzeProvider } from "@/contexts/pmsAnalyze/pmsAnalyzeProvider";
import { AnalyzerResultsCard, PMSAnalyzerTable } from "./components";
import styles from "./style";

const PMSAnalyzer = () => {
  return (
    <PMSAnalyzeProvider>
      <h2 style={styles.heading}> 📈 Portfolio VaR Analyzer </h2>
      <Box sx={styles.mainBox}>
        <Paper elevation={3} sx={styles.paper1}>
          <PMSAnalyzerTable />
        </Paper>
        <Paper elevation={3} sx={styles.paper2}>
          <AnalyzerResultsCard />
        </Paper>
      </Box>
    </PMSAnalyzeProvider>
  );
};

export default PMSAnalyzer;
