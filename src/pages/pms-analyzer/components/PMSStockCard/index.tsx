import { Box } from "@mui/material";
import { getPMSStockDetailsArr } from "./utils";
import type { PMSStockCardProps } from "./PMSStockCard.interface";
import styles from "./style";

const PMSStockCard = (props: PMSStockCardProps) => {
  const { symbol, data } = props;

  const detailsArr = getPMSStockDetailsArr(data);

  return (
    <Box sx={styles.main}>
      <Box sx={styles.topRow}>
        <p style={styles.symbol}>{symbol}</p>
        <p style={styles.weight}>Weight: {(data.weight * 100).toFixed(2)}%</p>
      </Box>
      <Box sx={styles.bottomRow}>
        {detailsArr.map(({ name, value }) => (
          <Box key={name}>
            <p style={styles.label}>{name}</p>
            <p style={styles.value}>{value}</p>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default PMSStockCard;
