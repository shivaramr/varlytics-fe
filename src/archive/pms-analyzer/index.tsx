import { useState, useEffect, useRef } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Button,
  Box,
  IconButton,
  Paper,
  Autocomplete,
  TextField,
} from "@mui/material";
import { Add as AddIcon, Delete as DeleteIcon } from "@mui/icons-material";
import { useSearchResults } from "@/api/general";
import { getSearchResults } from "@/api/general/service";
import { usePortfolioAnalyze } from "@/api/pms";
import { ToastUtils } from "@/hooks/useToast";
import DownloadIcon from "@mui/icons-material/Download";
import UploadIcon from "@mui/icons-material/Upload";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import csvTemplateUrl from "@/utils/PortfoliocsvTemplate.csv?url";
import type { GridColDef, GridRenderEditCellParams } from "@mui/x-data-grid";
import type {
  PortfolioVarRequest,
  PortfolioAnalyzeResponse,
} from "@/api/pms/pms.interface";
import { downloadAnalyzedPortfolioReport } from "./downloadAnalyzedPortfolioReport";

interface PortfolioRow {
  id: number;
  symbol: string;
  quantity: number;
}

interface StockOption {
  symbol: string;
  name: string;
  is_index: boolean;
  sub_symbol?: string;
}

const SymbolEditCell = (props: GridRenderEditCellParams) => {
  const { id, value, api, field } = props;
  const [inputValue, setInputValue] = useState(value || "");
  const [debouncedValue, setDebouncedValue] = useState("");

  // Debounce the input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(inputValue);
    }, 500);
    return () => clearTimeout(timer);
  }, [inputValue]);

  const { data: searchResults = [], isLoading } = useSearchResults(
    debouncedValue,
    debouncedValue.length > 0
  );

  const handleChange = (
    _event: React.SyntheticEvent,
    newValue: StockOption | null
  ) => {
    if (newValue) {
      const symbolValue = newValue.sub_symbol || newValue.symbol;
      api.setEditCellValue({ id, field, value: symbolValue });
      api.stopCellEditMode({ id, field });
    }
  };

  const handleInputChange = (
    _event: React.SyntheticEvent,
    newInputValue: string
  ) => {
    setInputValue(newInputValue);
    setDebouncedValue(newInputValue);
  };

  return (
    <Autocomplete
      value={null}
      inputValue={inputValue}
      onInputChange={handleInputChange}
      onChange={handleChange}
      options={searchResults}
      getOptionLabel={(option) => `${option.symbol} - ${option.name}`}
      loading={isLoading}
      fullWidth
      autoFocus
      openOnFocus
      sx={{
        height: "100%",
        "& .MuiInputBase-root": {
          height: "100%",
          alignItems: "center",
        },
        "& .MuiInput-root": {
          height: "100%",
        },
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          placeholder="Search symbol..."
          variant="standard"
          autoFocus
          sx={{
            height: "100%",
            "& .MuiInputBase-root": {
              height: "100%",
            },
            "& .MuiInput-input": {
              height: "100%",
              boxSizing: "border-box",
            },
          }}
        />
      )}
      renderOption={(props, option) => {
        const { key, ...restProps } =
          props as React.HTMLAttributes<HTMLLIElement> & { key: string };
        return (
          <li key={key} {...restProps}>
            <Box>
              <Box component="span" sx={{ fontWeight: "bold", mr: 1 }}>
                {option.symbol}
              </Box>
              <Box component="span" sx={{ color: "text.secondary" }}>
                {option.name}
              </Box>
              {option.sub_symbol && (
                <Box
                  component="span"
                  sx={{ ml: 1, fontSize: "0.85em", color: "primary.main" }}
                >
                  ({option.sub_symbol})
                </Box>
              )}
              {option.is_index && (
                <Box
                  component="span"
                  sx={{ ml: 1, fontSize: "0.75em", color: "info.main" }}
                >
                  [Index]
                </Box>
              )}
            </Box>
          </li>
        );
      }}
    />
  );
};

const PMSAnalyzer = () => {
  const [rows, setRows] = useState<PortfolioRow[]>([
    { id: 1, symbol: "", quantity: 0 },
  ]);
  const [nextId, setNextId] = useState(2);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
  const { data: varData, isLoading: isVarLoading } = usePortfolioAnalyze(
    portfolioRequest,
    enableVarQuery
  ) as {
    data: PortfolioAnalyzeResponse | undefined;
    isLoading: boolean;
    error: Error | null;
  };

  const handleAddRow = () => {
    const newRow: PortfolioRow = {
      id: nextId,
      symbol: "",
      quantity: 0,
    };
    setRows([...rows, newRow]);
    setNextId(nextId + 1);
  };

  const handleDeleteRow = (id: number) => {
    setRows(rows.filter((row) => row.id !== id));
  };

  const handleProcessRowUpdate = (newRow: PortfolioRow) => {
    setRows(rows.map((row) => (row.id === newRow.id ? newRow : row)));
    return newRow;
  };

  const handleUploadCSV = () => {
    fileInputRef.current?.click();
  };

  const validateSymbol = async (symbol: string): Promise<boolean> => {
    try {
      const results = await getSearchResults(symbol);
      // Check if the symbol exactly matches any result
      const exactMatch = results.some(
        (result) => result.symbol === symbol || result.sub_symbol === symbol
      );
      return exactMatch;
    } catch (error) {
      console.error(`Error validating symbol ${symbol}:`, error);
      return false;
    }
  };

  const parseCSV = (
    csvText: string
  ): { symbol: string; quantity: number }[] => {
    const lines = csvText.trim().split("\n");
    const headers = lines[0]
      .toLowerCase()
      .split(",")
      .map((h) => h.trim());

    const symbolIndex = headers.indexOf("symbol");
    const quantityIndex = headers.indexOf("quantity");

    if (symbolIndex === -1 || quantityIndex === -1) {
      throw new Error('CSV must contain "symbol" and "quantity" columns');
    }

    return lines
      .slice(1)
      .reduce<{ symbol: string; quantity: number }[]>((acc, line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return acc; // skip empty lines

        const values = trimmed.split(",").map((v) => v.trim());
        const symbol = values[symbolIndex];
        const quantity = parseFloat(values[quantityIndex]);

        if (!symbol) {
          throw new Error(`Missing symbol at row ${i + 2}`); // +2 accounts for header and 0-based index
        }

        if (isNaN(quantity) || quantity <= 0) {
          throw new Error(
            `Invalid quantity for symbol "${symbol}" at row ${i + 2}`
          );
        }

        acc.push({ symbol, quantity });
        return acc;
      }, []);
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Check file type
    if (!file.name.endsWith(".csv")) {
      ToastUtils.error("Please upload a CSV file");
      return;
    }

    try {
      const text = await file.text();
      const parsedData = parseCSV(text);

      if (parsedData.length === 0) {
        ToastUtils.error("CSV file is empty or contains no valid data");
        return;
      }

      // Validate all symbols
      ToastUtils.info("Validating symbols...");
      const validationResults = await Promise.all(
        parsedData.map(async (item) => ({
          ...item,
          isValid: await validateSymbol(item.symbol),
        }))
      );

      const invalidSymbols = validationResults.filter((item) => !item.isValid);

      if (invalidSymbols.length > 0) {
        const invalidSymbolsList = invalidSymbols
          .map((item) => item.symbol)
          .join(", ");
        ToastUtils.error(`Invalid symbols found: ${invalidSymbolsList}`);
        return;
      }

      // All symbols are valid, populate the grid
      const newRows: PortfolioRow[] = parsedData.map((item, index) => ({
        id: nextId + index,
        symbol: item.symbol,
        quantity: item.quantity,
      }));

      setRows(newRows);
      setNextId(nextId + parsedData.length);
      ToastUtils.success(
        `Successfully imported ${parsedData.length} portfolio entries`
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to process CSV file";
      ToastUtils.error(errorMessage);
      console.error("Error processing CSV:", error);
    } finally {
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleDownloadTemplateCSV = () => {
    const link = document.createElement("a");
    link.href = csvTemplateUrl;
    link.download = "portfolio_template.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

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
  };

  const columns: GridColDef[] = [
    {
      field: "symbol",
      headerName: "Symbol",
      flex: 1,
      editable: true,
      minWidth: 150,
      renderEditCell: (params) => <SymbolEditCell {...params} />,
    },
    {
      field: "quantity",
      headerName: "Quantity",
      flex: 1,
      editable: true,
      type: "number",
      minWidth: 150,
    },
    {
      field: "actions",
      headerName: "Remove",
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <IconButton
          color="error"
          onClick={() => handleDeleteRow(params.row.id)}
          size="small"
        >
          <DeleteIcon />
        </IconButton>
      ),
    },
  ];

  return (
    <>
      <h2 style={{ margin: "1rem" }}> 📈 Portfolio VaR Analyzer </h2>
      <div
        style={{
          padding: "1rem",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
        }}
      >
        <Paper
          elevation={3}
          style={{
            padding: "1rem",
            display: "flex",
            flexDirection: "column",
            height: "calc(100vh - 200px)",
          }}
        >
          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              flex: 1,
              minHeight: 0,
            }}
          >
            <input
              type="file"
              ref={fileInputRef}
              accept=".csv"
              style={{ display: "none" }}
              onChange={handleFileChange}
            />
            <Box
              sx={{
                mb: 2,
                display: "grid",
                gridTemplateColumns: "1fr 1fr 1fr",
                gap: 1,
              }}
            >
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddRow}
              >
                Add Row
              </Button>
              <Button
                variant="contained"
                startIcon={<UploadIcon />}
                onClick={handleUploadCSV}
              >
                Upload CSV
              </Button>
              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                onClick={handleDownloadTemplateCSV}
              >
                Download Template CSV
              </Button>
            </Box>
            <div style={{ flex: 1, width: "100%", minHeight: 0 }}>
              <DataGrid
                rows={rows}
                columns={columns}
                processRowUpdate={handleProcessRowUpdate}
                onProcessRowUpdateError={(error) => console.error(error)}
                disableRowSelectionOnClick
                sx={{
                  "& .MuiDataGrid-cell:focus": {
                    outline: "none",
                  },
                  "& .MuiDataGrid-cell:focus-within": {
                    outline: "none",
                  },
                }}
              />
            </div>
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
          </Box>
        </Paper>
        <Paper
          elevation={3}
          style={{
            padding: "1rem",
            height: "calc(100vh - 200px)",
            overflowY: "auto",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <h3 style={{ margin: 0 }}>📊 Portfolio Analysis Results</h3>
            {varData && varData.portfolio_analysis && !isVarLoading && (
              <Button
                variant="contained"
                color="error"
                startIcon={<PictureAsPdfIcon />}
                onClick={() => downloadAnalyzedPortfolioReport(varData)}
                size="small"
              >
                Download PDF Report
              </Button>
            )}
          </Box>
          {isVarLoading && (
            <Box sx={{ textAlign: "center", py: 4 }}>
              <p>Analyzing Portfolio...</p>
            </Box>
          )}
          {varData && varData.portfolio_analysis && !isVarLoading && (
            <Box sx={{ mt: 2 }}>
              {/* Portfolio Overview */}
              <Box sx={{ mb: 3 }}>
                <h4 style={{ marginBottom: "1rem", color: "#1976d2" }}>
                  Portfolio Overview
                </h4>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Total Value
                    </p>
                    <p
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        color: "#1976d2",
                        margin: 0,
                      }}
                    >
                      ₹
                      {varData.portfolio_analysis.total_value.toLocaleString(
                        "en-IN",
                        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                      )}
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Holdings
                    </p>
                    <p
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        margin: 0,
                      }}
                    >
                      {
                        Object.keys(
                          varData.portfolio_analysis.portfolio_composition
                        ).length
                      }
                    </p>
                  </Box>
                </Box>
              </Box>

              {/* Risk Metrics */}
              <Box sx={{ mb: 3 }}>
                <h4 style={{ marginBottom: "1rem", color: "#1976d2" }}>
                  Risk Metrics
                </h4>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Expected Return
                    </p>
                    <p
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        color: "#2e7d32",
                        margin: 0,
                      }}
                    >
                      {(
                        varData.portfolio_analysis.expected_return * 100
                      ).toFixed(2)}
                      %
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Portfolio Volatility
                    </p>
                    <p
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        color: "#ed6c02",
                        margin: 0,
                      }}
                    >
                      {(
                        varData.portfolio_analysis.portfolio_volatility * 100
                      ).toFixed(2)}
                      %
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Sharpe Ratio
                    </p>
                    <p
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        color: "#1976d2",
                        margin: 0,
                      }}
                    >
                      {varData.portfolio_analysis.sharpe_ratio.toFixed(4)}
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Portfolio Beta
                    </p>
                    <p
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        color: "#9c27b0",
                        margin: 0,
                      }}
                    >
                      {varData.portfolio_analysis.portfolio_beta.toFixed(4)}
                    </p>
                  </Box>
                </Box>
              </Box>

              {/* VaR Analysis */}
              <Box sx={{ mb: 3 }}>
                <h4 style={{ marginBottom: "1rem", color: "#1976d2" }}>
                  Value at Risk (VaR) -{" "}
                  {(varData.portfolio_analysis.confidence_level * 100).toFixed(
                    1
                  )}
                  % Confidence
                </h4>
                <Box sx={{ display: "grid", gap: 1.5 }}>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Variance-Covariance VaR
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#d32f2f",
                        margin: 0,
                      }}
                    >
                      ₹
                      {Math.abs(
                        varData.portfolio_analysis.VaR.variance_covariance
                      ).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Historical VaR
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#d32f2f",
                        margin: 0,
                      }}
                    >
                      ₹
                      {Math.abs(
                        varData.portfolio_analysis.VaR.historical
                      ).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "background.paper",
                      border: 1,
                      borderColor: "divider",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Monte Carlo VaR
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#d32f2f",
                        margin: 0,
                      }}
                    >
                      ₹
                      {Math.abs(
                        varData.portfolio_analysis.VaR.monte_carlo
                      ).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#ffebee",
                      border: 1,
                      borderColor: "#d32f2f",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Expected Shortfall (CVaR)
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#b71c1c",
                        margin: 0,
                      }}
                    >
                      ₹
                      {Math.abs(
                        varData.portfolio_analysis.VaR.expected_shortfall
                      ).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                  </Box>
                </Box>
              </Box>

              {/* Forecast Horizon */}
              <Box sx={{ mb: 3 }}>
                <Box
                  sx={{
                    p: 2,
                    bgcolor: "#e3f2fd",
                    border: 1,
                    borderColor: "#1976d2",
                    borderRadius: 1,
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "#666",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Forecast Horizon
                  </p>
                  <p
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: "bold",
                      color: "#1976d2",
                      margin: 0,
                    }}
                  >
                    {varData.portfolio_analysis.forecast_horizon_days} days
                  </p>
                </Box>
              </Box>

              {/* Movement Probabilities */}
              <Box sx={{ mb: 3 }}>
                <h4 style={{ marginBottom: "1rem", color: "#1976d2" }}>
                  Movement Probabilities
                </h4>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#e8f5e9",
                      border: 1,
                      borderColor: "#2e7d32",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Probability Up
                    </p>
                    <p
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        color: "#2e7d32",
                        margin: 0,
                      }}
                    >
                      {(
                        varData.portfolio_analysis.probability_up * 100
                      ).toFixed(2)}
                      %
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#ffebee",
                      border: 1,
                      borderColor: "#d32f2f",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Probability Down
                    </p>
                    <p
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: "bold",
                        color: "#d32f2f",
                        margin: 0,
                      }}
                    >
                      {(
                        varData.portfolio_analysis.probability_down * 100
                      ).toFixed(2)}
                      %
                    </p>
                  </Box>
                </Box>
              </Box>

              {/* Expected Movements */}
              <Box sx={{ mb: 3 }}>
                <h4 style={{ marginBottom: "1rem", color: "#1976d2" }}>
                  Expected Movements
                </h4>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#e8f5e9",
                      border: 1,
                      borderColor: "#2e7d32",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Expected Upside
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#2e7d32",
                        margin: 0,
                      }}
                    >
                      ₹
                      {varData.portfolio_analysis.expected_upside.toLocaleString(
                        "en-IN",
                        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                      )}
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#ffebee",
                      border: 1,
                      borderColor: "#d32f2f",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Expected Downside
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#d32f2f",
                        margin: 0,
                      }}
                    >
                      ₹
                      {Math.abs(
                        varData.portfolio_analysis.expected_downside
                      ).toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                  </Box>
                </Box>
              </Box>

              {/* Stress Test Scenarios */}
              <Box sx={{ mb: 3 }}>
                <h4 style={{ marginBottom: "1rem", color: "#1976d2" }}>
                  Stress Test Scenarios
                </h4>
                <Box
                  sx={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 2,
                  }}
                >
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#ffebee",
                      border: 1,
                      borderColor: "#d32f2f",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Market Crash (-20%)
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#d32f2f",
                        margin: 0,
                      }}
                    >
                      ₹
                      {varData.portfolio_analysis.stress_test.market_crash_20.toLocaleString(
                        "en-IN",
                        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                      )}
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#ffcdd2",
                      border: 1,
                      borderColor: "#b71c1c",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Market Crash (-30%)
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#b71c1c",
                        margin: 0,
                      }}
                    >
                      ₹
                      {varData.portfolio_analysis.stress_test.market_crash_30.toLocaleString(
                        "en-IN",
                        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                      )}
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#e8f5e9",
                      border: 1,
                      borderColor: "#2e7d32",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Market Boom (+20%)
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#2e7d32",
                        margin: 0,
                      }}
                    >
                      ₹
                      {varData.portfolio_analysis.stress_test.market_boom_20.toLocaleString(
                        "en-IN",
                        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                      )}
                    </p>
                  </Box>
                  <Box
                    sx={{
                      p: 2,
                      bgcolor: "#c8e6c9",
                      border: 1,
                      borderColor: "#1b5e20",
                      borderRadius: 1,
                    }}
                  >
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "#666",
                        marginBottom: "0.25rem",
                      }}
                    >
                      Market Boom (+30%)
                    </p>
                    <p
                      style={{
                        fontSize: "1.3rem",
                        fontWeight: "bold",
                        color: "#1b5e20",
                        margin: 0,
                      }}
                    >
                      ₹
                      {varData.portfolio_analysis.stress_test.market_boom_30.toLocaleString(
                        "en-IN",
                        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                      )}
                    </p>
                  </Box>
                </Box>
              </Box>

              {/* Portfolio Composition */}
              <Box sx={{ mb: 2 }}>
                <h4 style={{ marginBottom: "1rem", color: "#1976d2" }}>
                  Portfolio Composition
                </h4>
                <Box sx={{ display: "grid", gap: 2 }}>
                  {Object.entries(
                    varData.portfolio_analysis.portfolio_composition
                  ).map(([symbol, data]) => (
                    <Box
                      key={symbol}
                      sx={{
                        p: 2,
                        bgcolor: "background.paper",
                        border: 1,
                        borderColor: "divider",
                        borderRadius: 1,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 1,
                        }}
                      >
                        <p
                          style={{
                            fontSize: "1.1rem",
                            fontWeight: "bold",
                            color: "#1976d2",
                            margin: 0,
                          }}
                        >
                          {symbol}
                        </p>
                        <p
                          style={{
                            fontSize: "0.9rem",
                            color: "#666",
                            margin: 0,
                          }}
                        >
                          Weight: {(data.weight * 100).toFixed(2)}%
                        </p>
                      </Box>
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr 1fr",
                          gap: 2,
                        }}
                      >
                        <Box>
                          <p
                            style={{
                              fontSize: "0.75rem",
                              color: "#666",
                              margin: 0,
                            }}
                          >
                            Quantity
                          </p>
                          <p
                            style={{
                              fontSize: "1rem",
                              fontWeight: "bold",
                              margin: 0,
                            }}
                          >
                            {data.quantity}
                          </p>
                        </Box>
                        <Box>
                          <p
                            style={{
                              fontSize: "0.75rem",
                              color: "#666",
                              margin: 0,
                            }}
                          >
                            Current Price
                          </p>
                          <p
                            style={{
                              fontSize: "1rem",
                              fontWeight: "bold",
                              margin: 0,
                            }}
                          >
                            ₹
                            {data.current_price.toLocaleString("en-IN", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </p>
                        </Box>
                        <Box>
                          <p
                            style={{
                              fontSize: "0.75rem",
                              color: "#666",
                              margin: 0,
                            }}
                          >
                            Value
                          </p>
                          <p
                            style={{
                              fontSize: "1rem",
                              fontWeight: "bold",
                              color: "#1976d2",
                              margin: 0,
                            }}
                          >
                            ₹
                            {data.value.toLocaleString("en-IN", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </p>
                        </Box>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          )}
          {!varData && !isVarLoading && (
            <Box sx={{ textAlign: "center", py: 4, color: "text.secondary" }}>
              <p>No results yet. Submit your portfolio to analyze.</p>
            </Box>
          )}
        </Paper>
      </div>
    </>
  );
};

export default PMSAnalyzer;
