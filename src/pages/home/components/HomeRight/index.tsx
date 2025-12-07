import { Box } from "@mui/material";
import {
  useNiftySummary,
  useNiftyTechnicalRisk,
  useNiftyEventsSentiment,
} from "@/api/nifty";
import GuageCard from "../GuageCard";
import ValueCard from "../ValueCard";
import NewsGroupCard from "../NewsGroupCard";
import { getReqrdData, getVolatilityArr } from "./utils";
import styles from "./style";

const HomeRight = () => {
  const { data: niftySummary } = useNiftySummary();
  const { data: niftyTechnicalRisk } =
    useNiftyTechnicalRisk();
  const { data: niftyEventsSentiment } = useNiftyEventsSentiment();

  const reqrdData = getReqrdData(niftySummary);
  const volatilityArr = getVolatilityArr(niftyTechnicalRisk);
  const news = niftyEventsSentiment?.news_feed || [];

  return (
    <Box sx={styles.main}>
      <GuageCard data={reqrdData} />
      {volatilityArr.map((item) => (
        <ValueCard key={item.label} item={{ ...item, isPositive: true }} />
      ))}
      {!!news.length && (
        <Box sx={styles.newsGroup}>
          <NewsGroupCard news={news} />
        </Box>
      )}
    </Box>
  );
};

export default HomeRight;
