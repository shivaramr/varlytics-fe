import { Tooltip } from "@mui/material";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import styles from "./style.module.css";

const TextCard = (props: {
  item: { name: string; value: string | number | undefined; info?: string };
}) => {
  const { item } = props;

  return (
    <div className={styles.textCardMain}>
      <p>
        {item.name}
        {item.info ? (
          <Tooltip title={item.info}>
            <InfoOutlineIcon />
          </Tooltip>
        ) : null}
      </p>
      <div className={styles.value}>{item.value}</div>
    </div>
  );
};

export default TextCard;
