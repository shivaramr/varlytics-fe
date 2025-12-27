import { get } from "@/utils/get";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getProcessedData = (macdData: any) => {
  if (!get(macdData, "dates.length")) return [];

  const newArr = new Array(macdData.dates.length).fill(null);
  if (macdData) {
    return newArr.reduce((acc, _, idx) => {
      const newObj = {
        histogramVal: macdData.histogram[idx],
        macdVal: macdData.macd[idx],
        signalVal: macdData.signal[idx],
        date: macdData.dates[idx],
      };
      return [...acc, newObj];
    }, []);
  }
  return [{ histogramVal: 0, macdVal: 0, signalVal: 0, date: "Oct" }];
};
