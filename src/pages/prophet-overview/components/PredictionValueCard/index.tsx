import { Box, Typography } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import type { PredictionValueCardProps } from "./predictionValueCard.interface";
import styles from "./style";

const PredictionValueCard = (props: PredictionValueCardProps) => {
  const { label, value } = props;
  return (
    <Box key={label} sx={styles.main}>
      <Typography component="p" sx={styles.m0}>
        {label}
      </Typography>
      <Typography sx={styles.value}>
        {value === "bearish" ? (
          <TrendingDownIcon sx={styles.icon} color="error" />
        ) : null}
        {value === "bullish" ? (
          <TrendingUpIcon sx={styles.icon} color="success" />
        ) : null}
        {value ?? "N/A"}
      </Typography>
    </Box>
  );
};

export default PredictionValueCard;
