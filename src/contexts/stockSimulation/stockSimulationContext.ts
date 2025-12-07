import { createContext, useContext } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
export type StockSimulationState = {
  searchValue: string;
  selectedQuery: string;
  selectedSimType: string;
  simulationResult: any | null;
  isLoading: boolean;
  error: Error | null;
};

export type StockSimulationActions =
  | { type: 'SET_SEARCH_VALUE'; payload: string }
  | { type: 'SET_SELECTED_QUERY'; payload: string }
  | { type: 'SET_SELECTED_SIM_TYPE'; payload: string }
  | { type: 'SET_SIM_RESULT'; payload: any }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: Error | null };

export const StockSimulationContext = createContext<{
  state: StockSimulationState;
  dispatch: React.Dispatch<StockSimulationActions>;
} | undefined>(undefined);

export function useStockSimStates() {
  const context = useContext(StockSimulationContext);
  if (!context) {
    throw new Error('useStockSimStates must be used within a StockSimulationProvider');
  }
  return context;
}


