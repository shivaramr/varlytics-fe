import { IconButton } from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import { SymbolEditCell } from "..";
import type { GridColDef } from "@mui/x-data-grid";

export const getPMSAnalyzerDatagridColumns = (
  handleDeleteRow: (id: number) => void
): GridColDef[] => {
  return [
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
};
