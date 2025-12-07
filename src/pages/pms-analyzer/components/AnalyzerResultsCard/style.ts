const AnalyzerResultCardsStyles = {
  headingBox: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 2,
  },
  headingh3: { margin: 0 },
  resultsParent: { mt: 2 },
  mb3Container: { mb: 3 },
  blueTitle: { marginBottom: "1rem", color: "#1976d2" },
  twoColGrids: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 },
  subItemBox: {
    p: 2,
    bgcolor: "background.paper",
    border: 1,
    borderColor: "divider",
    borderRadius: 1,
    svg: {
      fontSize: "small",
      color: "#1e96d6",
      cursor: "pointer",
      ml: 0.5,
    },
  },
  itemTitle: {
    fontSize: "0.85rem",
    color: "#666",
    marginBottom: "0.25rem",
    display: "flex",
    alignItems: "center",
  },
  subItemValue: {
    fontSize: "1.5rem",
    fontWeight: "bold",
    m: 0,
  },
  varCardBox: { display: "grid", gap: 1.5 },
  varCardValue: {
    fontSize: "1.3rem",
    fontWeight: "bold",
    color: "#d32f2f",
    m: 0,
  },
  generalCard: {
    p: 2,
    border: 1,
    borderRadius: 1,
  },
  portfolioCompositionCards: { display: "grid", gap: 2 },
};

export default AnalyzerResultCardsStyles;
