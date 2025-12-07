import { createContext, useContext } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
export type VarlyticsState = {
  showSideNav: boolean;
  searchValue: string;
  selectedQuery: string;
  simulationData: any | null;
  isLoading: boolean;
  error: Error | null;
};

export type VarlyticsActions = 
  | { type: 'SET_SEARCH_VALUE'; payload: string }
  | { type: 'SET_SELECTED_QUERY'; payload: string }
  | { type: 'SET_SIMULATION_DATA'; payload: any }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: Error | null };

export const VarlyticsContext = createContext<{
  state: VarlyticsState;
  dispatch: React.Dispatch<VarlyticsActions>;
} | undefined>(undefined);

export function useVarlyticsStates() {
  const context = useContext(VarlyticsContext);
  if (!context) {
    throw new Error('useVarlyticsStates must be used within a VarlyticsProvider');
  }
  return context;
}

