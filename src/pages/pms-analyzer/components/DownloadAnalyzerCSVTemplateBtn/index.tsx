import { Button } from "@mui/material";
import { Download as DownloadIcon } from "@mui/icons-material";
import { handleAnalyzerDwnldTemplateCSV } from "./utils";

const DownloadAnalyzerCSVTemplateBtn = () => {
  return (
    <Button
      variant="contained"
      startIcon={<DownloadIcon />}
      onClick={handleAnalyzerDwnldTemplateCSV}
    >
      Download Template CSV
    </Button>
  );
};

export default DownloadAnalyzerCSVTemplateBtn;
