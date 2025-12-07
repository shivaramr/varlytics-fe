import VarlyticsMain from "./components/VarlyticsMain";
import { VarlyticsProvider } from "@/contexts/varlytics/varlyticsProvider";

const Varlytics1 = () => {
  return (
    <VarlyticsProvider>
      <VarlyticsMain />
    </VarlyticsProvider>
  );
};

export default Varlytics1;
