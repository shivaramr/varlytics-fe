import { createContext, useContext } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
export type ProphetOverviewState = {
  showSideNav: boolean;
  searchValue: string;
  selectedQuery: string;
  forecastDays: number;
  predictionData: any | null;
  isLoading: boolean;
  error: Error | null;
};

export type ProphetOverviewActions = 
  | { type: 'SET_SEARCH_VALUE'; payload: string }
  | { type: 'SET_SELECTED_QUERY'; payload: string }
  | { type: 'SET_FORECAST_DAYS'; payload: number }
  | { type: 'SET_PREDICTION_DATA'; payload: any }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: Error | null };

export const ProphetOverviewContext = createContext<{
  state: ProphetOverviewState;
  dispatch: React.Dispatch<ProphetOverviewActions>;
} | undefined>(undefined);

export function useProphetOverviewStates() {
  const context = useContext(ProphetOverviewContext);
  if (!context) {
    throw new Error('useProphetOverviewStates must be used within an CommonProvider');
  }
  return context;
}
