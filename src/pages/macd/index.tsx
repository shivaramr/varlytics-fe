import { MACDProvider } from "@/contexts/macd/macdProvider";
import MACDMain from "./components/MACDMain";

const MACD = () => {
  return (
    <MACDProvider>
      <MACDMain />
    </MACDProvider>
  );
};

export default MACD;
