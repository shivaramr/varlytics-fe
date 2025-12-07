import { useReducer, type ReactNode, useEffect } from 'react';
import { StockFundamentalsContext, type StockFundamentalsState, type StockFundamentalsActions } from './stockFundamentalsContext';
import { useStockFundamentals } from '@/api/stock';

const getInitialState = (): StockFundamentalsState => {
  return {
    showSideNav: true,
    searchValue: '',
    selectedQuery: '',
    stockData: null,
    isLoading: false,
    error: null,
  };
};

function stockFundamentalsReducer(state: StockFundamentalsState, action: StockFundamentalsActions): StockFundamentalsState {
  switch (action.type) {
    case 'TOGGLE_SIDENAV':
      return { ...state, showSideNav: !state.showSideNav };
    case 'SET_SEARCH_VALUE':
      return { ...state, searchValue: action.payload };
    case 'SET_SELECTED_QUERY':
      return { ...state, selectedQuery: action.payload };
    case 'SET_STOCK_DATA':
      return { ...state, stockData: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

export const StockFundamentalsProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(stockFundamentalsReducer, undefined, getInitialState);

  const { data, isLoading, error } = useStockFundamentals(
    state.selectedQuery,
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
      dispatch({ type: 'SET_STOCK_DATA', payload: data });
    }
  }, [data]);

  return (
    <StockFundamentalsContext.Provider value={{ state, dispatch }}>
      {children}
    </StockFundamentalsContext.Provider>
  );
};
