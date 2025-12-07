import { createContext, useContext } from 'react';

export type CommonState = {
  showSideNav: boolean;
  searchValue: string;
};

export type CommonActions = 
  | { type: 'TOGGLE_SIDENAV' }
  | { type: 'LOGOUT' }
  | { type: 'SET_SEARCH_VALUE'; payload: string };

export const CommonContext = createContext<{
  state: CommonState;
  dispatch: React.Dispatch<CommonActions>;
} | undefined>(undefined);

export function useCommonStates() {
  const context = useContext(CommonContext);
  if (!context) {
    throw new Error('useCommonStates must be used within an CommonProvider');
  }
  return context;
}
