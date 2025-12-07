const HomeLeftStyles = {
  main: { height: "100%", display: "flex", flexDirection: "column" },
  valueCardsParent: {
    display: "flex",
    justifyContent: "space-between",
    padding: "1rem",
    paddingRight: 0,
    gap: "1rem",
    //   background: "#f5f5f5",
  },
  mainGraph: { paddingLeft: "1rem", paddingRight: "0" },
  generalCardsParent: {
    paddingTop: "1rem",
    paddingLeft: "1rem",
    display: "grid",
    gap: "1rem",
    gridTemplateColumns: "1fr 1fr",
  },
  riskMetricsCardsParent: {
    paddingTop: "1rem",
    paddingLeft: "1rem",
    display: "grid",
    gap: "1rem",
    gridTemplateColumns: "1fr 1fr 1fr",
  },
};

export default HomeLeftStyles;
