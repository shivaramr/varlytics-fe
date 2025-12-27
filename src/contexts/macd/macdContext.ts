import { createContext, useContext } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
export type MACDState = {
  searchValue: string;
  selectedQuery: string;
  macdData: any | null;
  processedData: any[] | null;
  isLoading: boolean;
  error: Error | null;
};

export type MACDActions = 
  | { type: 'SET_SEARCH_VALUE'; payload: string }
  | { type: 'SET_SELECTED_QUERY'; payload: string }
  | { type: 'SET_MACD_DATA'; payload: any }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: Error | null };

export const MACDContext = createContext<{
  state: MACDState;
  dispatch: React.Dispatch<MACDActions>;
} | undefined>(undefined);

export function useMACDStates() {
  const context = useContext(MACDContext);
  if (!context) {
    throw new Error('useMACDStates must be used within an MACDProvider');
  }
  return context;
}
