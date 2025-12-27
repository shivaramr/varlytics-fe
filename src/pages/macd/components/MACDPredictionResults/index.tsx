import { useMemo } from "react";
import { Alert } from "@mui/material";
import { useMACDStates } from "@/contexts/macd/macdContext";
import { analyseMacdTrend, getAlertSeverity } from "./utils";
import styles from "./style";

const MACDPredictionResult = () => {
  const { state } = useMACDStates();

  const { processedData } = state;

  const macdResult = useMemo(() => {
    return analyseMacdTrend(processedData);
  }, [processedData]);

  const severityColor = useMemo(() => {
    return getAlertSeverity(macdResult);
  }, [macdResult]);

  if (!macdResult) return null;

  return (
    <Alert sx={styles.alert} severity={severityColor}>
      <strong>{macdResult.trend}</strong> ({macdResult.strength}) — {macdResult.reason}
    </Alert>
  );
};

export default MACDPredictionResult;
