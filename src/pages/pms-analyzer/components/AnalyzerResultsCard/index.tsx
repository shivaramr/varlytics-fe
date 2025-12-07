import { Box, Tooltip, Typography } from "@mui/material";
import InfoOutlineIcon from "@mui/icons-material/InfoOutline";
import { CalculatingAnalyze, DownloadPMSReportBtn, NoAnalyzeResults, PMSStockCard } from "..";
import { usePMSAnalyzeStates } from "@/contexts/pmsAnalyze/pmsAnalyzeContext";
import {
  getBottom2ColCards,
  getStressTestCards,
  getHorizonCards,
  getTopColCards,
  getVaRCards,
} from "./utils";
import styles from "./style";

const AnalyzerResultsCard = () => {
  const {
    state: { portfolioAnalyzeQuery },
  } = usePMSAnalyzeStates();
  const { data: varData, isLoading } = portfolioAnalyzeQuery;

  const top2ColCards = getTopColCards(varData);
  const VaRCards = getVaRCards(varData);
  const horizonCards = getHorizonCards(varData);
  const bottom2ColCards = getBottom2ColCards(varData);
  const stressTestCards = getStressTestCards(varData);

  return (
    <>
      <Box sx={styles.headingBox}>
        <h3 style={styles.headingh3}>📊 Portfolio Analysis Results</h3>
        {varData && varData.portfolio_analysis && !isLoading && <DownloadPMSReportBtn />}
      </Box>
      {isLoading && <CalculatingAnalyze />}
      {varData && varData.portfolio_analysis && !isLoading && (
        <Box sx={styles.resultsParent}>
          {top2ColCards.map((item) => (
            <Box key={item.title} sx={styles.mb3Container}>
              <h4 style={styles.blueTitle}>{item.title}</h4>
              <Box sx={styles.twoColGrids}>
                {item.subItems.map((subItem) => (
                  <Box key={subItem.name} sx={styles.subItemBox}>
                    <p style={styles.itemTitle}>
                      {subItem.name}
                      {"info" in subItem && subItem.info ? (
                        <Tooltip title={"info" in subItem ? subItem?.info : ""}>
                          <InfoOutlineIcon />
                        </Tooltip>
                      ) : null}
                    </p>
                    <Typography
                      component="p"
                      sx={{
                        ...styles.subItemValue,
                        color: subItem.valueColor,
                      }}
                    >
                      {subItem.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}

          <Box sx={styles.mb3Container}>
            <h4 style={styles.blueTitle}>
              Value at Risk (VaR) - {(varData.portfolio_analysis.confidence_level * 100).toFixed(1)}
              % Confidence
            </h4>
            <Box sx={styles.varCardBox}>
              {VaRCards.map((item) => (
                <Box key={item.label} sx={styles.subItemBox}>
                  <p style={styles.itemTitle}>{item.label}</p>
                  <Typography component="p" sx={styles.varCardValue}>
                    ₹
                    {Math.abs(item.value).toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>

          <Box sx={styles.mb3Container}>
            {horizonCards.map((item) => (
              <Box
                key={item.name}
                sx={{
                  ...styles.generalCard,
                  bgcolor: item.bgColor,
                  borderColor: item.color,
                }}
              >
                <p style={styles.itemTitle}>{item.name}</p>
                <Typography
                  component="p"
                  sx={{
                    ...styles.subItemValue,
                    color: item.color,
                  }}
                >
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>

          {bottom2ColCards.map((item) => (
            <Box key={item.title} sx={styles.mb3Container}>
              <h4 style={styles.blueTitle}>{item.title}</h4>
              <Box sx={styles.twoColGrids}>
                {item.subItems.map((subItem) => (
                  <Box
                    key={subItem.name}
                    sx={{
                      ...styles.generalCard,
                      bgcolor: subItem.bgColor,
                      borderColor: subItem.color,
                    }}
                  >
                    <p style={styles.itemTitle}>{subItem.name}</p>
                    <Typography
                      component="p"
                      sx={{
                        ...styles.subItemValue,
                        color: subItem.color,
                      }}
                    >
                      {subItem.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}

          {stressTestCards.map((item) => (
            <Box sx={styles.mb3Container}>
              <h4 style={styles.blueTitle}>{item.title}</h4>
              <Box sx={styles.twoColGrids}>
                {item.subItems.map((subItem) => (
                  <Box
                    key={subItem.name}
                    sx={{
                      ...styles.subItemBox,
                      borderColor: subItem.color,
                      background: subItem.bgColor,
                    }}
                  >
                    <p style={styles.itemTitle}>{subItem.name}</p>
                    <Typography
                      component="p"
                      sx={{
                        ...styles.subItemValue,
                        color: subItem.color,
                      }}
                    >
                      {subItem.value}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}

          <Box sx={styles.mb3Container}>
            <h4 style={styles.blueTitle}>Portfolio Composition</h4>
            <Box sx={styles.portfolioCompositionCards}>
              {Object.entries(varData.portfolio_analysis.portfolio_composition)
                .sort(([, aData], [, bData]) => bData.value - aData.value)
                .map(([symbol, data]) => (
                  <PMSStockCard key={symbol} symbol={symbol} data={data} />
                ))}
            </Box>
          </Box>
        </Box>
      )}
      {!varData && !isLoading && <NoAnalyzeResults />}
    </>
  );
};

export default AnalyzerResultsCard;
