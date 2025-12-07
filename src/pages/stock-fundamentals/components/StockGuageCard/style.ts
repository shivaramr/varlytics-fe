const StockGuageCardStyles = {
  main: {
    padding: "1rem",
    border: "1px solid #ccc",
    borderRadius: "0.75rem",
    display: "flex",
    flexDirection: "column",
    "& svg":{
      alignSelf: 'center'
    }
  },
  heading: {
    margin: 0,
    fontWeight: "bold"
  },
  weekRangeContainer: {
    display: "flex",
    justifyContent: "space-between",
  },
  weekRangeItem: {
    span: {
      color: "#9d9d9d",
      fontSize: "0.875rem",
    },
    h2: {
      margin: 0,
      fontSize: "1.5rem",
      fontWeight: "bold"
    },
  },
  currentValue: {
    margin: 0,
    textAlign: "center",
    fontSize: "1.5rem",
    fontWeight: "bold"
  },
};

export default StockGuageCardStyles;

