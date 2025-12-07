import { useRef } from "react";
import { Button } from "@mui/material";
import { ToastUtils } from "@/hooks";
import { Upload as UploadIcon } from "@mui/icons-material";
import { usePMSVaRStates } from "@/contexts/pmsVaR/pmsVaRContext";
import { pmsVARParseCSV, pmsVaRvalidateSymbol } from "./utils";
import type { PortfolioRow } from "../PMSVaRTable/PMSVaRTable.interface";

const PMSVaRUploadPortfolioBtn = () => {
  const { state, dispatch } = usePMSVaRStates();
  const { nextId } = state;

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadCSV = () => {
    fileInputRef.current?.click();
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
      const parsedData = pmsVARParseCSV(text);

      if (parsedData.length === 0) {
        ToastUtils.error("CSV file is empty or contains no valid data");
        return;
      }

      // Validate all symbols
      ToastUtils.info("Validating symbols...");
      const validationResults = await Promise.all(
        parsedData.map(async (item) => ({
          ...item,
          isValid: await pmsVaRvalidateSymbol(item.symbol),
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

      dispatch({
        type: "SET_ROWS",
        payload: { rows: newRows, nextId: nextId + parsedData.length },
      });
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

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        accept=".csv"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      <Button
        variant="contained"
        startIcon={<UploadIcon />}
        onClick={handleUploadCSV}
      >
        Upload CSV
      </Button>
    </>
  );
};

export default PMSVaRUploadPortfolioBtn;
