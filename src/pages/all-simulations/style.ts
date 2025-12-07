const allSimulationStyles = {
  main: { padding: "1rem" },
  content: { display: "grid", gap: "0.5rem" },
  headerRow: {
    display: "grid",
    border: "1px solid #ccc",
    borderRadius: "1.5rem",
    padding: "0.5rem 1rem",
    gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 1fr",
    textAlign: "center",
    fontWeight: "bold",
    background: "#1e96d6",
    color: "#fff",
    position: "sticky" as React.CSSProperties["position"],
    top: 8,
  } as React.CSSProperties,
  alignStart: {
    textAlign: "start",
  } as React.CSSProperties,
  contentRow: {
    display: "grid",
    border: "1px solid #ccc",
    borderRadius: "1.5rem",
    padding: "0.5rem 1rem",
    gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 1fr",
    textAlign: "center",
  } as React.CSSProperties,
  firstCell: {
    textAlign: "start",
    fontWeight: "bold",
  } as React.CSSProperties,
};

export default allSimulationStyles;
