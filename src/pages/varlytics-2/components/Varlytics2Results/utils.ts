/* eslint-disable @typescript-eslint/no-explicit-any */

export const getNumValueCardsData = (data: any) => {
  return [
    {
      name: "Minimum",
      value: `₹${data?.min || 0}`,
    },
    {
      name: "Mean",
      value: `₹${data?.mean || 0}`,
    },
    {
      name: "Maximum",
      value: `₹${data?.max || 0}`,
    },
  ];
};

export const getGeneralCardsData = (data: any) => {
  return [
    {
      name: "India VIX",
      value: data?.vix_value || 0,
    },
    {
      name: "Current Price",
      value: `₹${data?.current_price || 0}`,
    },
  ];
};

