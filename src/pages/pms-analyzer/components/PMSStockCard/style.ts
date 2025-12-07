const PMSStockCardStyles = {
  main: {
    p: 2,
    bgcolor: "background.paper",
    border: 1,
    borderColor: "divider",
    borderRadius: 1,
  },
  topRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 1,
  },
  symbol: {
    fontSize: "1.1rem",
    fontWeight: "bold",
    color: "#1976d2",
    margin: 0,
  },
  weight: { fontSize: "0.9rem", color: "#666", margin: 0 },
  bottomRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 2,
  },
  label: {
    fontSize: "0.75rem",
    color: "#666",
    margin: 0,
  },
  value: {
    fontSize: "1rem",
    fontWeight: "bold",
    margin: 0,
  },
};

export default PMSStockCardStyles;
