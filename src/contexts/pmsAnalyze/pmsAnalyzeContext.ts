import { createContext, useContext } from 'react';
import type { PortfolioAnalyzeResponse } from '@/api/pms/pms.interface';

export interface PortfolioRow {
  id: number;
  symbol: string;
  quantity: number;
}

export type PortfolioAnalyzeQueryState = {
  data: PortfolioAnalyzeResponse | undefined;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  isSuccess: boolean;
  isFetching: boolean;
};

export type PMSAnalyzeState = {
  portfolioAnalyzeQuery: PortfolioAnalyzeQueryState;
  rows: PortfolioRow[];
  nextId: number;
};

export type PMSAnalyzeActions = 
  | { type: 'SET_PORTFOLIO_ANALYZE_QUERY'; payload: PortfolioAnalyzeQueryState }
  | { type: 'ADD_ROW' }
  | { type: 'DELETE_ROW'; payload: number }
  | { type: 'UPDATE_ROW'; payload: PortfolioRow }
  | { type: 'SET_ROWS'; payload: { rows: PortfolioRow[]; nextId: number } };

export const PMSAnalyzeContext = createContext<{
  state: PMSAnalyzeState;
  dispatch: React.Dispatch<PMSAnalyzeActions>;
} | undefined>(undefined);

export function usePMSAnalyzeStates() {
  const context = useContext(PMSAnalyzeContext);
  if (!context) {
    throw new Error('usePMSAnalyzeStates must be used within a PMSAnalyzeProvider');
  }
  return context;
}
