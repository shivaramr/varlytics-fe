import { Button } from "@mui/material";
import { Download as DownloadIcon } from "@mui/icons-material";
import { handlePMSVaRDwnldTemplateCSV } from "./utils";

const DownloadPMSVaRCSVTemplateBtn = () => {
  return (
    <Button
      variant="contained"
      startIcon={<DownloadIcon />}
      onClick={handlePMSVaRDwnldTemplateCSV}
    >
      Download Template CSV
    </Button>
  );
};

export default DownloadPMSVaRCSVTemplateBtn;
