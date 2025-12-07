import { StockSimMain } from "./components";
import { StockSimulationProvider } from "@/contexts/stockSimulation/stockSimulationProvider";

const StockSimulations = () => {
  return (
    <StockSimulationProvider>
      <StockSimMain />
    </StockSimulationProvider>
  );
};

export default StockSimulations;
