import { Button } from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import { usePMSVaRStates } from "@/contexts/pmsVaR/pmsVaRContext";

const AddRowBtn = () => {
  const { dispatch } = usePMSVaRStates();

  const handleAddRow = () => {
    dispatch({ type: "ADD_ROW" });
  };

  return (
    <Button variant="contained" startIcon={<AddIcon />} onClick={handleAddRow}>
      Add Row
    </Button>
  );
};

export default AddRowBtn;
