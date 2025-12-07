import { useRef } from "react";
import { Button } from "@mui/material";
import { Upload as UploadIcon } from "@mui/icons-material";
import { ToastUtils } from "@/hooks";
import { usePMSAnalyzeStates } from "@/contexts/pmsAnalyze/pmsAnalyzeContext";
import { analyzerParseCSV, analyzerValidateSymbol } from "./utils";
import type { PortfolioRow } from "@/contexts/pmsAnalyze/pmsAnalyzeContext";
import styles from "./style";

const PMSAnalyzerUploadPortfolioBtn = () => {
  const { state, dispatch } = usePMSAnalyzeStates();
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

    if (!file.name.endsWith(".csv")) {
      ToastUtils.error("Please upload a CSV file");
      return;
    }

    try {
      const text = await file.text();
      const parsedData = analyzerParseCSV(text);

      if (parsedData.length === 0) {
        ToastUtils.error("CSV file is empty or contains no valid data");
        return;
      }

      ToastUtils.info("Validating symbols...");
      const validationResults = await Promise.all(
        parsedData.map(async (item) => ({
          ...item,
          isValid: await analyzerValidateSymbol(item.symbol),
        }))
      );

      const invalidSymbols = validationResults.filter((item) => !item.isValid);
      if (invalidSymbols.length > 0) {
        const invalidSymbolsList = invalidSymbols
          .map((i) => i.symbol)
          .join(", ");
        ToastUtils.error(`Invalid symbols found: ${invalidSymbolsList}`);
        return;
      }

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
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        accept=".csv"
        style={styles.input}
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

export default PMSAnalyzerUploadPortfolioBtn;
