import { useReducer, type ReactNode, useEffect } from "react";
import { MACDContext, type MACDState, type MACDActions } from "./macdContext";
import { useStockMACD } from "@/api/stock";
import { getProcessedData } from "./utils";

const getInitialState = (): MACDState => {
  return {
    searchValue: "",
    selectedQuery: "",
    macdData: null,
    processedData: null,
    isLoading: false,
    error: null,
  };
};

function macdReducer(state: MACDState, action: MACDActions): MACDState {
  switch (action.type) {
    case "SET_SEARCH_VALUE":
      return { ...state, searchValue: action.payload };
    case "SET_SELECTED_QUERY":
      return { ...state, selectedQuery: action.payload };
    case "SET_MACD_DATA":
      return {
        ...state,
        macdData: action.payload,
        processedData: getProcessedData(action.payload),
      };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

export const MACDProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(macdReducer, undefined, getInitialState);

  const { data, isLoading, error } = useStockMACD(
    state.selectedQuery,
    state.selectedQuery.length > 0
  );

  useEffect(() => {
    dispatch({ type: "SET_LOADING", payload: isLoading });
  }, [isLoading]);

  useEffect(() => {
    dispatch({ type: "SET_ERROR", payload: error });
  }, [error]);

  useEffect(() => {
    if (data) {
      dispatch({ type: "SET_MACD_DATA", payload: data });
    }
  }, [data]);

  return <MACDContext.Provider value={{ state, dispatch }}>{children}</MACDContext.Provider>;
};
