import { useReducer, type ReactNode, useEffect } from 'react';
import { VarlyticsContext, type VarlyticsState, type VarlyticsActions } from './varlyticsContext';
import { useVarlyticsSimulation } from '@/api/varlytics';

const getInitialState = (): VarlyticsState => {
  return {
    showSideNav: true,
    searchValue: '',
    selectedQuery: '',
    simulationData: null,
    isLoading: false,
    error: null,
  };
};

function varlyticsReducer(state: VarlyticsState, action: VarlyticsActions): VarlyticsState {
  switch (action.type) {
    case 'SET_SEARCH_VALUE':
      return { ...state, searchValue: action.payload };
    case 'SET_SELECTED_QUERY':
      return { ...state, selectedQuery: action.payload };
    case 'SET_SIMULATION_DATA':
      return { ...state, simulationData: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

export const VarlyticsProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(varlyticsReducer, undefined, getInitialState);

  const { data, isLoading, error } = useVarlyticsSimulation(
    { stockSymbol: state.selectedQuery },
    state.selectedQuery.length > 0
  );

  useEffect(() => {
    dispatch({ type: 'SET_LOADING', payload: isLoading });
  }, [isLoading]);

  useEffect(() => {
    dispatch({ type: 'SET_ERROR', payload: error });
  }, [error]);

  useEffect(() => {
    if (data) {
      dispatch({ type: 'SET_SIMULATION_DATA', payload: data });
    }
  }, [data]);

  return (
    <VarlyticsContext.Provider value={{ state, dispatch }}>
      {children}
    </VarlyticsContext.Provider>
  );
};

