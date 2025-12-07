import { useEffect, useState } from "react";
import { ToastUtils } from "@/hooks";
import { Box, Button } from "@mui/material";
import { usePortfolioVar } from "@/api/pms";
import { usePMSVaRStates } from "@/contexts/pmsVaR/pmsVaRContext";
import type { PortfolioVarRequest } from "@/api/pms/pms.interface";

const PMSVaRSubmitBtn = () => {
  const { state, dispatch } = usePMSVaRStates();
  const { rows } = state;

  // Portfolio VaR configuration
  const [portfolioRequest, setPortfolioRequest] = useState<PortfolioVarRequest>(
    {
      holdings: [],
      num_simulations: 10000,
      num_days: 252,
      confidence_level: 0.995,
      include_garch: false,
    }
  );
  const [enableVarQuery, setEnableVarQuery] = useState(false);

  // Portfolio VaR API call
  const portfolioVarQuery = usePortfolioVar(portfolioRequest, enableVarQuery);

  const {
    data,
    isLoading: isVarLoading,
    isError,
    error,
    isSuccess,
    isFetching,
  } = portfolioVarQuery;

  const handleSubmit = () => {
    // Validate that we have at least one row with valid data
    const validRows = rows.filter(
      (row) => row.symbol && row.symbol.trim() !== "" && row.quantity > 0
    );

    if (validRows.length === 0) {
      ToastUtils.error("Please add at least one valid portfolio holding");
      return;
    }

    // Prepare the portfolio request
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

    // Enable the query to trigger the API call
    setEnableVarQuery(true);
    // ToastUtils.info("Calculating Portfolio VaR...");
  };

  // Store all query values in context whenever they change
  useEffect(() => {
    dispatch({
      type: "SET_PORTFOLIO_VAR_QUERY",
      payload: {
        data,
        isLoading: isVarLoading,
        isError,
        error,
        isSuccess,
        isFetching,
      },
    });
  }, [data, isVarLoading, isError, error, isSuccess, isFetching, dispatch]);

  return (
    <Box sx={{ mt: 2 }}>
      <Button
        variant="contained"
        color="primary"
        fullWidth
        onClick={handleSubmit}
        disabled={isVarLoading}
      >
        {isVarLoading ? "Calculating..." : "Submit Portfolio"}
      </Button>
    </Box>
  );
};

export default PMSVaRSubmitBtn;
