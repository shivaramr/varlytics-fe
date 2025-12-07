import styles from "./style.module.css";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const NewsGroupCard = (props: { news: Array<any> }) => {
  const { news } = props;

  return (
    <div className={styles.newsGroupMain}>
      {news.map((item, index) => (
        <div key={index} className={styles.newsRow}>
          {item?.title}
        </div>
      ))}
    </div>
  );
};

export default NewsGroupCard;
