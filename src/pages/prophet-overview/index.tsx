import ProphetOverviewMain from "./components/ProphetOverviewMain";
import { ProphetOverviewProvider } from "@/contexts/prophetOverview/prophetOverviewProvider";

const ProphetOverview = () => {
  return (
    <ProphetOverviewProvider>
      <ProphetOverviewMain />
    </ProphetOverviewProvider>
  );
};

export default ProphetOverview;
