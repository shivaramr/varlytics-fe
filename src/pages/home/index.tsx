import HomeLeft from "./components/HomeLeft";
import HomeRight from "./components/HomeRight";
import styles from "./style.module.css";

const Home = () => {
  return (
    <div className={styles.homeMain}>
      <HomeLeft />
      <HomeRight />
    </div>
  );
};

export default Home;
