import { Box, Typography } from "@mui/material";
import SpeedometerChart from "@/components/Charts/SpeedometerChart";
import type { StockGuageCardProps } from "./stockGuageCard.interface";
import styles from "./style";

const StockGuageCard = (props: StockGuageCardProps) => {
  const {
    hereValue,
    item: { low, high, value },
  } = props;

  return (
    <Box sx={styles.main}>
      <Typography variant="h6" component="h3" sx={styles.heading}>
        52-Week Performance
      </Typography>
      <SpeedometerChart value={hereValue} />
      <Box sx={styles.weekRangeContainer}>
        <Box sx={styles.weekRangeItem}>
          <Typography component="span">52W Low</Typography>
          <Typography variant="h5" component="h2">
            ₹{low}
          </Typography>
        </Box>
        <Box sx={styles.weekRangeItem}>
          <Typography component="span">52W High</Typography>
          <Typography variant="h5" component="h2">
            ₹{high}
          </Typography>
        </Box>
      </Box>
      <Typography variant="h5" component="h2" sx={styles.currentValue}>
        ₹{value}
      </Typography>
    </Box>
  );
};

export default StockGuageCard;
