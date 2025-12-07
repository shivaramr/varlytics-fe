import { createContext, useContext } from 'react';
import type { PortfolioVarResponse } from '@/api/pms/pms.interface';
import type { PortfolioRow } from '@/pages/pms-var/components/PMSVaRTable/PMSVaRTable.interface';

export type PortfolioVarQueryState = {
  data: PortfolioVarResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isSuccess: boolean;
  isFetching: boolean;
};

export type PMSVaRState = {
  portfolioVarQuery: PortfolioVarQueryState;
  rows: PortfolioRow[];
  nextId: number;
};

export type PMSVaRActions = 
  | { type: 'SET_PORTFOLIO_VAR_QUERY'; payload: PortfolioVarQueryState }
  | { type: 'ADD_ROW' }
  | { type: 'DELETE_ROW'; payload: number }
  | { type: 'UPDATE_ROW'; payload: PortfolioRow }
  | { type: 'SET_ROWS'; payload: { rows: PortfolioRow[]; nextId: number } };

export const PMSVaRContext = createContext<{
  state: PMSVaRState;
  dispatch: React.Dispatch<PMSVaRActions>;
} | undefined>(undefined);

export function usePMSVaRStates() {
  const context = useContext(PMSVaRContext);
  if (!context) {
    throw new Error('usePMSVaRStates must be used within an PMSVaRProvider');
  }
  return context;
}
