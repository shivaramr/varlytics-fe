import StockFundamentalsMain from "./components/StockFundamentalsMain";
import { StockFundamentalsProvider } from "@/contexts/stockFundamentals/stockFundamentalsProvider";

const StockFundamentals = () => {
  return (
    <StockFundamentalsProvider>
      <StockFundamentalsMain />
    </StockFundamentalsProvider>
  );
};

export default StockFundamentals;
