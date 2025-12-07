const PMSAnalyserTableStyles = {
  main: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    flex: 1,
    minHeight: 0,
  },
  headerBtns: {
    mb: 2,
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 1,
  },
  datagridParent: { flex: 1, width: "100%", minHeight: 0 },
  datagrid: {
    "& .MuiDataGrid-cell:focus": { outline: "none" },
    "& .MuiDataGrid-cell:focus-within": { outline: "none" },
  },
};

export default PMSAnalyserTableStyles;
