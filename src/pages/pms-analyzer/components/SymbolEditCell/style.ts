const SymbolEditCellStyles = {
  autocomplete: {
    height: "100%",
    "& .MuiInputBase-root": {
      height: "100%",
      alignItems: "center",
    },
    "& .MuiInput-root": {
      height: "100%",
    },
  },
  textField: {
    height: "100%",
    "& .MuiInputBase-root": {
      height: "100%",
    },
    "& .MuiInput-input": {
      height: "100%",
      boxSizing: "border-box",
    },
  },
  symbol: { fontWeight: "bold", mr: 1 },
  name: { color: "text.secondary" },
  subSymbol: { ml: 1, fontSize: "0.85em", color: "primary.main" },
  index: { ml: 1, fontSize: "0.75em", color: "info.main" },
};

export default SymbolEditCellStyles;
