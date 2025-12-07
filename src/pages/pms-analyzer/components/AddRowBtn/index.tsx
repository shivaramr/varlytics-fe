import { Button } from "@mui/material";
import { Add as AddIcon } from "@mui/icons-material";
import { usePMSAnalyzeStates } from "@/contexts/pmsAnalyze/pmsAnalyzeContext";

const AddRowBtn = () => {
  const { dispatch } = usePMSAnalyzeStates();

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
