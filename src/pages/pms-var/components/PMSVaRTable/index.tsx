import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AddRowBtn from "../AddRowBtn";
import PMSVaRSubmitBtn from "../PMSVaRSubmitBtn";
import PMSVaRUploadPortfolioBtn from "../PMSVaRUploadPortfolioBtn";
import DownloadPMSVaRCSVTemplateBtn from "../DownloadPMSVaRCSVTemplateBtn";
import { usePMSVaRStates } from "@/contexts/pmsVaR/pmsVaRContext";
import { getPMSVarDatagridColumns } from "./utils";
import type { PortfolioRow } from "./PMSVaRTable.interface";
import styles from "./style";

const PMSVaRTable = () => {
  const { state, dispatch } = usePMSVaRStates();
  const { rows } = state;

  const handleDeleteRow = (id: number) => {
    dispatch({ type: "DELETE_ROW", payload: id });
  };

  const handleProcessRowUpdate = (newRow: PortfolioRow) => {
    dispatch({ type: "UPDATE_ROW", payload: newRow });
    return newRow;
  };

  const columns = getPMSVarDatagridColumns(handleDeleteRow);

  return (
    <Box sx={styles.main}>
      <Box sx={styles.btnHeaders}>
        <AddRowBtn />
        <PMSVaRUploadPortfolioBtn />
        <DownloadPMSVaRCSVTemplateBtn />
      </Box>
      <Box style={styles.dataGridParent}>
        <DataGrid
          rows={rows}
          columns={columns}
          processRowUpdate={handleProcessRowUpdate}
          onProcessRowUpdateError={(error) => console.error(error)}
          disableRowSelectionOnClick
          sx={styles.dataGrid}
        />
      </Box>
      <PMSVaRSubmitBtn />
    </Box>
  );
};

export default PMSVaRTable;
