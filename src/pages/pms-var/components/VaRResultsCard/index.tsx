import { Box, Typography } from "@mui/material";
import { usePMSVaRStates } from "@/contexts/pmsVaR/pmsVaRContext";
import { CalculatingVar, NoVaRResults } from "..";
import {
  getVaRResultsCardTopRow,
  getVaRResultsCardBottomRow,
  getVaRResultsCardMiddleRow,
} from "./utils";
import styles from "./styles";

const VaRResultsCard = () => {
  const {
    state: { portfolioVarQuery, rows },
  } = usePMSVaRStates();
  const { data: varData, isLoading: isVarLoading } = portfolioVarQuery;

  const topRows = getVaRResultsCardTopRow(varData, rows.length);
  const middleRows = getVaRResultsCardMiddleRow(varData);
  const bottomRows = getVaRResultsCardBottomRow(varData);

  return (
    <>
      <h3>📊 Portfolio VaR Results</h3>
      {isVarLoading && <CalculatingVar />}
      {varData && varData.var_analysis && !isVarLoading && (
        <Box sx={styles.mt2}>
          {topRows.map((item) => (
            <Box key={item.title} sx={styles.mb3}>
              <h4 style={styles.heading}>{item.title}</h4>
              <Box sx={styles.twoColGrid}>
                {item.subItems.map((subItem) => (
                  <Box key={subItem.title} sx={styles.card}>
                    <p style={styles.cardTitle}>{subItem.title}</p>
                    <Typography
                      component="p"
                      sx={styles.cardValue}
                      color={subItem.valueColor}
                    >
                      {subItem.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
          {middleRows.map((item) => (
            <Box key={item.title} sx={styles.mb3}>
              <h4 style={styles.heading}>{item.title}</h4>
              <Box sx={styles.oneColGrid}>
                {item.subItems.map((subItem) => (
                  <Box
                    key={subItem.title}
                    sx={{
                      ...styles.card,
                      bgcolor: subItem?.backgroundColor,
                      borderColor: subItem?.borderColor || "divider",
                    }}
                  >
                    <p style={styles.cardTitle}>{subItem.title}</p>
                    <Typography
                      component="p"
                      style={styles.cardValue}
                      color="#b71c1c"
                    >
                      {subItem.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
          {bottomRows.map((item) => (
            <Box key={item.title} sx={styles.mb3}>
              <h4 style={styles.heading}>{item.title}</h4>
              <Box sx={styles.twoColGrid}>
                {item.subItems.map((subItem) => (
                  <Box
                    key={subItem.title}
                    sx={{
                      ...styles.card,
                      bgcolor: subItem.backgroundColor,
                      borderColor: subItem.color,
                    }}
                  >
                    <p style={styles.cardTitle}>{subItem.title}</p>
                    <Typography
                      component="p"
                      sx={styles.cardValue}
                      color={subItem.color}
                    >
                      {subItem.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      )}
      {!varData && !isVarLoading && <NoVaRResults />}
    </>
  );
};

export default VaRResultsCard;
