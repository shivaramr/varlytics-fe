export const get52WeekValues = (
  low: number | undefined,
  high: number | undefined
) => {
  return [
    {
      label: "52W Low",
      value: low,
    },
    {
      label: "52W High",
      value: high,
    },
  ];
};
