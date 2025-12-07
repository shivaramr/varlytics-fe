import { useReducer, type ReactNode, useEffect } from 'react';
import { ProphetOverviewContext, type ProphetOverviewState, type ProphetOverviewActions } from './prophetOverviewContext';
import { usePricePrediction } from '@/api/prophet';

const getInitialState = (): ProphetOverviewState => {
  return {
    showSideNav: true,
    searchValue: '',
    selectedQuery: '',
    forecastDays: 30,
    predictionData: null,
    isLoading: false,
    error: null,
  };
};

function prophetOverviewReducer(state: ProphetOverviewState, action: ProphetOverviewActions): ProphetOverviewState {
  switch (action.type) {
    case 'SET_SEARCH_VALUE':
      return { ...state, searchValue: action.payload };
    case 'SET_SELECTED_QUERY':
      return { ...state, selectedQuery: action.payload };
    case 'SET_FORECAST_DAYS':
      return { ...state, forecastDays: action.payload };
    case 'SET_PREDICTION_DATA':
      return { ...state, predictionData: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

export const ProphetOverviewProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(prophetOverviewReducer, undefined, getInitialState);

  const { data, isLoading, error } = usePricePrediction(
    { query: state.selectedQuery, forecast_days: state.forecastDays },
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
      dispatch({ type: 'SET_PREDICTION_DATA', payload: data });
    }
  }, [data]);

  return (
    <ProphetOverviewContext.Provider value={{ state, dispatch }}>
      {children}
    </ProphetOverviewContext.Provider>
  );
};
