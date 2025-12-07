import { createContext, useContext } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
export type StockFundamentalsState = {
  showSideNav: boolean;
  searchValue: string;
  selectedQuery: string;
  stockData: any | null;
  isLoading: boolean;
  error: Error | null;
};

export type StockFundamentalsActions = 
  | { type: 'TOGGLE_SIDENAV' }
  | { type: 'LOGOUT' }
  | { type: 'SET_SEARCH_VALUE'; payload: string }
  | { type: 'SET_SELECTED_QUERY'; payload: string }
  | { type: 'SET_STOCK_DATA'; payload: any }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: Error | null };

export const StockFundamentalsContext = createContext<{
  state: StockFundamentalsState;
  dispatch: React.Dispatch<StockFundamentalsActions>;
} | undefined>(undefined);

export function useStockFundamentalsStates() {
  const context = useContext(StockFundamentalsContext);
  if (!context) {
    throw new Error('useStockFundamentalsStates must be used within an StockFundamentalsProvider');
  }
  return context;
}
