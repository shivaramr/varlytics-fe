import { useReducer, type ReactNode } from 'react';
import { PMSVaRContext, type PMSVaRState, type PMSVaRActions } from './pmsVaRContext';

const getInitialState = (): PMSVaRState => {
  return {
    portfolioVarQuery: {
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

function pmsVaRReducer(state: PMSVaRState, action: PMSVaRActions): PMSVaRState {
  switch (action.type) {
    case 'SET_PORTFOLIO_VAR_QUERY':
      return { ...state, portfolioVarQuery: action.payload };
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

export const PMSVaRProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(pmsVaRReducer, undefined, getInitialState);

  return (
    <PMSVaRContext.Provider value={{ state, dispatch }}>
      {children}
    </PMSVaRContext.Provider>
  );
};
