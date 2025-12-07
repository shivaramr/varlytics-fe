import { Tooltip } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import type { CardDataItem } from "../HomeLeft/utils";
import styles from "./style.module.css";

const ValueCard = (props: { item: CardDataItem }) => {
  const { item } = props;

  return (
    <div className={styles.valueCardMain}>
      <p>
        {item.label}
        {item.info ? (
          <Tooltip
            title={item.info}
            componentsProps={{
              tooltip: {
                sx: { whiteSpace: "pre-line" },
              },
            }}
          >
            <InfoOutlineIcon />
          </Tooltip>
        ) : null}
      </p>
      <div className={styles.value}>
        {item.label === "MACD" &&
          typeof item.trend === "number" &&
          (item.trend > 0 ? (
            <TrendingUpIcon color="success" fontSize="large" />
          ) : item.trend < 0 ? (
            <TrendingDownIcon color="error" fontSize="large" />
          ) : null)}
        {item.value}{" "}
      </div>
    </div>
  );
};

export default ValueCard;
