const PMSVaRTableStyles = {
  main: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    flex: 1,
    minHeight: 0,
  },
  btnHeaders: {
    mb: 2,
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 1,
  },
  dataGridParent: { flex: 1, width: "100%", minHeight: 0 },
  dataGrid: {
    "& .MuiDataGrid-cell:focus": {
      outline: "none",
    },
    "& .MuiDataGrid-cell:focus-within": {
      outline: "none",
    },
  },
};

export default PMSVaRTableStyles;
