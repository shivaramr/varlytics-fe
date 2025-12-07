import { Button } from "@mui/material";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import { downloadAnalyzedPortfolioReport } from "./downloadAnalyzedPortfolioReport";
import { usePMSAnalyzeStates } from "@/contexts/pmsAnalyze/pmsAnalyzeContext";

const DownloadPMSReportBtn = () => {
  const {
    state: { portfolioAnalyzeQuery },
  } = usePMSAnalyzeStates();
  const { data: varData } = portfolioAnalyzeQuery;

  return (
    <Button
      variant="contained"
      color="error"
      startIcon={<PictureAsPdfIcon />}
      onClick={() => downloadAnalyzedPortfolioReport(varData)}
      size="small"
    >
      Download PDF Report
    </Button>
  );
};

export default DownloadPMSReportBtn;
