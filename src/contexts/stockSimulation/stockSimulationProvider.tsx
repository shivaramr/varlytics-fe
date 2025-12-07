import { useEffect, useReducer, type ReactNode } from 'react';
import { StockSimulationContext, type StockSimulationActions, type StockSimulationState } from './stockSimulationContext';

const getInitialState = (): StockSimulationState => ({
  searchValue: '',
  selectedQuery: '',
  selectedSimType: '',
  simulationResult: null,
  isLoading: false,
  error: null,
});

function stockSimulationReducer(
  state: StockSimulationState,
  action: StockSimulationActions
): StockSimulationState {
  switch (action.type) {
    case 'SET_SEARCH_VALUE':
      return { ...state, searchValue: action.payload };
    case 'SET_SELECTED_QUERY':
      return { ...state, selectedQuery: action.payload };
    case 'SET_SELECTED_SIM_TYPE':
      return { ...state, selectedSimType: action.payload };
    case 'SET_SIM_RESULT':
      return { ...state, simulationResult: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

export const StockSimulationProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(stockSimulationReducer, undefined, getInitialState);

  // Placeholder for future effects if we wire automatic fetching
  useEffect(() => {
    // no-op
  }, []);

  return (
    <StockSimulationContext.Provider value={{ state, dispatch }}>
      {children}
    </StockSimulationContext.Provider>
  );
};


