import { Box, Typography } from "@mui/material";
import type { StockValueCardProps } from "./stockValueCard.interface";
import styles from "./style";

const StockValueCard = (props: StockValueCardProps) => {
  const { label, value } = props;
  return (
    <Box key={label} sx={styles.main}>
      <Typography component="p" sx={styles.label}>
        {label}
      </Typography>
      <Typography sx={styles.value}>{value ?? "N/A"}</Typography>
    </Box>
  );
};

export default StockValueCard;
