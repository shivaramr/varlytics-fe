import { useEffect, useState } from "react";
import { ToastUtils } from "@/hooks";
import { Box, Button } from "@mui/material";
import { usePortfolioAnalyze } from "@/api/pms";
import { usePMSAnalyzeStates } from "@/contexts/pmsAnalyze/pmsAnalyzeContext";
import type { PortfolioVarRequest } from "@/api/pms/pms.interface";
import styles from "./style";

const PMSAnalyzerSubmitBtn = () => {
  const { state, dispatch } = usePMSAnalyzeStates();
  const { rows } = state;

  const [portfolioRequest, setPortfolioRequest] = useState<PortfolioVarRequest>(
    {
      holdings: [],
      num_simulations: 10000,
      num_days: 252,
      confidence_level: 0.995,
      include_garch: false,
    }
  );
  const [enabled, setEnabled] = useState(false);

  const portfolioAnalyzeQuery = usePortfolioAnalyze(portfolioRequest, enabled);

  const { data, isLoading, isError, error, isSuccess, isFetching } =
    portfolioAnalyzeQuery;

  const handleSubmit = () => {
    const validRows = rows.filter(
      (row) => row.symbol && row.symbol.trim() !== "" && row.quantity > 0
    );
    if (validRows.length === 0) {
      ToastUtils.error("Please add at least one valid portfolio holding");
      return;
    }

    const holdings = validRows.map((row) => ({
      symbol: row.symbol,
      quantity: row.quantity,
    }));
    setPortfolioRequest({
      holdings,
      num_simulations: 10000,
      num_days: 252,
      confidence_level: 0.995,
      include_garch: false,
    });
    setEnabled(true);
  };

  useEffect(() => {
    dispatch({
      type: "SET_PORTFOLIO_ANALYZE_QUERY",
      payload: { data, isLoading, isError, error, isSuccess, isFetching },
    });
  }, [data, isLoading, isError, error, isSuccess, isFetching, dispatch]);

  return (
    <Box sx={styles.main}>
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handleSubmit}
        disabled={isLoading}
      >
        {isLoading ? "Analyzing..." : "Submit Portfolio"}
      </Button>
    </Box>
  );
};

export default PMSAnalyzerSubmitBtn;
