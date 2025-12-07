import { Tooltip, Box } from "@mui/material";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import type { DescriptionCardProps } from "./descriptionCard.interface";
import styles from "./style";

const DescriptionCard = (props: DescriptionCardProps) => {
  const {
    item: {
      average_day_to_hit,
      change_percent,
      description,
      direction,
      probability_percent,
      target_price,
    },
  } = props;

  return (
    <Box>
      <Box sx={styles.container}>
        <Box>
          <label style={styles.label}>
            Target Price
          </label>
          <br />
          <strong style={styles.value}>₹{target_price}</strong>
        </Box>
        <Box sx={styles.textAlignEnd}>
          <label style={styles.label}>
            Average Days to Hit
          </label>
          <br />
          <strong style={styles.value}>
            {average_day_to_hit || "--"} days
          </strong>
        </Box>
        
        <Box>
          <label style={styles.label}>
            Change (%)
            {direction === "downside" ? (
              <TrendingDownIcon
                style={styles.trendingDownIcon}
              />
            ) : null}
            {direction === "upside" ? (
              <TrendingUpIcon
                style={styles.trendingUpIcon}
              />
            ) : null}
          </label>
          <br />
          <strong
            style={{
              ...styles.changeValue,
              color:
                direction === "upside"
                  ? "green"
                  : direction === "downside"
                  ? "red"
                  : "",
            }}
          >
            {change_percent}
            <span style={styles.percentSymbol}>%</span>
            {direction === "downside" ? (
              <ArrowDownwardIcon
                style={styles.arrowDownIcon}
              />
            ) : null}
            {direction === "upside" ? (
              <ArrowUpwardIcon
                style={styles.arrowUpIcon}
              />
            ) : null}
          </strong>
        </Box>

        <Box sx={styles.textAlignEnd}>
          <label style={styles.label}>
            Probability (%)
          </label>
          <br />
          <strong style={styles.value}>
            {probability_percent || "--"}
            <span style={styles.percentSymbol}>%</span>
          </strong>
        </Box>

        <Box sx={styles.textAlignEnd}>
          <label style={styles.label}>Info</label>
          <br />
          <Tooltip title={description} style={styles.infoIcon}>
            <InfoOutlineIcon />
          </Tooltip>
        </Box>
      </Box>
      &nbsp;&nbsp;
    </Box>
  );
};

export default DescriptionCard;
