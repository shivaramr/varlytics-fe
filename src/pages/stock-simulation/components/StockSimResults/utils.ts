/* eslint-disable @typescript-eslint/no-explicit-any */
export const getStockSimTestCols = (simulationResult: any) => {
  return [
    { name: "Number of Days", value: simulationResult?.num_days || 0 },
    {
      name: "Number of Simulations",
      value: simulationResult?.num_simulations || 0,
    },

    {
      name: "Simulation Type",
      value: simulationResult?.simulation_type || "",
    },
    { name: "Minimum Value", value: `₹${simulationResult?.result?.min || 0}` },
    { name: "Mean Value", value: `₹${simulationResult?.result?.mean || 0}` },
    { name: "Maximum Value", value: `₹${simulationResult?.result?.max || 0}` },
    {
      name: "P(min)",
      info: "Shows how often the minimum value occurred across all simulated outcomes.",
      value: `${((simulationResult?.result?.["P(min)"] || 0) * 100).toFixed(
        2
      )} %`,
    },
    {
      name: "P(max)",
      info: "Shows how often the maximum value occurred across all simulated outcomes.",
      value: `${((simulationResult?.result?.["P(max)"] || 0) * 100).toFixed(
        2
      )} %`,
    },
    {
      name: "Date",
      value: new Date().toLocaleDateString(),
    },
  ];
};
