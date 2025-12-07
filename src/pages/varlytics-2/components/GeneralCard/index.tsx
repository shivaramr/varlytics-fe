import { Box } from "@mui/material";
import type { GeneralCardProps } from "./generalCard.interface";
import styles from "./style";

const GeneralCard = (props: GeneralCardProps) => {
  const {
    item: { name, value },
  } = props;

  return (
    <Box sx={styles.container}>
      <p style={styles.label}>{name}</p>
      <strong style={styles.value}>
        {value ?? "N/A"}
      </strong>
    </Box>
  );
};

export default GeneralCard;
