import SpeedometerChart from "@/components/Charts/SpeedometerChart";
import styles from "./style.module.css";
import { get52WeekValues } from "./utils";

const GuageCard = (props: {
  data: { value: number; valueMax: number; low: number; high: number };
}) => {
  const {
    data: { value, valueMax, low, high },
  } = props;

  const hereValue = (value / valueMax) * 100;
  const fiftyTwoWeekValues = get52WeekValues(low, high);

  return (
    <div className={styles.guageCardMain}>
      <h3>52-Week Performance</h3>
      <SpeedometerChart value={hereValue} />
      <div className={styles.rangeContainer}>
        {fiftyTwoWeekValues.map(({ label, value }) => (
          <div key={label}>
            <span>{label}</span>
            <p>{value}</p>
          </div>
        ))}
      </div>
      <h2>{value}</h2>
    </div>
  );
};

export default GuageCard;
