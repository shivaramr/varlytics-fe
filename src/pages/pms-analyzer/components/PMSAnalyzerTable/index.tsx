import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import {
  AddRowBtn,
  PMSAnalyzerSubmitBtn,
  PMSAnalyzerUploadPortfolioBtn,
  DownloadAnalyzerCSVTemplateBtn,
} from "..";
import { usePMSAnalyzeStates } from "@/contexts/pmsAnalyze/pmsAnalyzeContext";
import { getPMSAnalyzerDatagridColumns } from "./utils";
import type { PortfolioRow } from "@/contexts/pmsAnalyze/pmsAnalyzeContext";
import styles from "./style";

const PMSAnalyzerTable = () => {
  const { state, dispatch } = usePMSAnalyzeStates();
  const { rows } = state;

  const handleDeleteRow = (id: number) => {
    dispatch({ type: "DELETE_ROW", payload: id });
  };

  const handleProcessRowUpdate = (newRow: PortfolioRow) => {
    dispatch({ type: "UPDATE_ROW", payload: newRow });
    return newRow;
  };

  const columns = getPMSAnalyzerDatagridColumns(handleDeleteRow);

  return (
    <Box sx={styles.main}>
      <Box sx={styles.headerBtns}>
        <AddRowBtn />
        <PMSAnalyzerUploadPortfolioBtn />
        <DownloadAnalyzerCSVTemplateBtn />
      </Box>
      <Box style={styles.datagridParent}>
        <DataGrid
          rows={rows}
          columns={columns}
          processRowUpdate={handleProcessRowUpdate}
          onProcessRowUpdateError={(error) => console.error(error)}
          disableRowSelectionOnClick
          sx={styles.datagrid}
        />
      </Box>
      <PMSAnalyzerSubmitBtn />
    </Box>
  );
};

export default PMSAnalyzerTable;
