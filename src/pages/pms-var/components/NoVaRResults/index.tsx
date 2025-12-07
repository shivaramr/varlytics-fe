import { Box } from "@mui/material";
import styles from './style';

const NoVaRResults = () => {
  return (
    <Box sx={styles.main}>
      <p>No results yet. Submit your portfolio to calculate VaR.</p>
    </Box>
  );
};

export default NoVaRResults;
