import { useReducer, type ReactNode } from 'react';
import { PMSAnalyzeContext, type PMSAnalyzeState, type PMSAnalyzeActions } from './pmsAnalyzeContext';

const getInitialState = (): PMSAnalyzeState => {
  return {
    portfolioAnalyzeQuery: {
      data: undefined,
      isLoading: false,
      isError: false,
      error: null,
      isSuccess: false,
      isFetching: false,
    },
    rows: [{ id: 1, symbol: "", quantity: 0 }],
    nextId: 2,
  };
};

function pmsAnalyzeReducer(state: PMSAnalyzeState, action: PMSAnalyzeActions): PMSAnalyzeState {
  switch (action.type) {
    case 'SET_PORTFOLIO_ANALYZE_QUERY':
      return { ...state, portfolioAnalyzeQuery: action.payload };
    case 'ADD_ROW':
      return {
        ...state,
        rows: [
          ...state.rows,
          { id: state.nextId, symbol: "", quantity: 0 },
        ],
        nextId: state.nextId + 1,
      };
    case 'DELETE_ROW':
      return {
        ...state,
        rows: state.rows.filter((row) => row.id !== action.payload),
      };
    case 'UPDATE_ROW':
      return {
        ...state,
        rows: state.rows.map((row) =>
          row.id === action.payload.id ? action.payload : row
        ),
      };
    case 'SET_ROWS':
      return {
        ...state,
        rows: action.payload.rows,
        nextId: action.payload.nextId,
      };
    default:
      return state;
  }
}

export const PMSAnalyzeProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(pmsAnalyzeReducer, undefined, getInitialState);

  return (
    <PMSAnalyzeContext.Provider value={{ state, dispatch }}>
      {children}
    </PMSAnalyzeContext.Provider>
  );
};
