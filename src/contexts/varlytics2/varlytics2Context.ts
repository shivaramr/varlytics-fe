import { createContext, useContext } from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Varlytics2State = {
  showSideNav: boolean;
  searchValue: string;
  selectedQuery: string;
  simulationData: any | null;
  isLoading: boolean;
  error: Error | null;
};

export type Varlytics2Actions = 
  | { type: 'SET_SEARCH_VALUE'; payload: string }
  | { type: 'SET_SELECTED_QUERY'; payload: string }
  | { type: 'SET_SIMULATION_DATA'; payload: any }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: Error | null };

export const Varlytics2Context = createContext<{
  state: Varlytics2State;
  dispatch: React.Dispatch<Varlytics2Actions>;
} | undefined>(undefined);

export function useVarlytics2States() {
  const context = useContext(Varlytics2Context);
  if (!context) {
    throw new Error('useVarlytics2States must be used within a Varlytics2Provider');
  }
  return context;
}

