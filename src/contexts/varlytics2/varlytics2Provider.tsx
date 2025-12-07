import { useReducer, type ReactNode, useEffect } from 'react';
import { Varlytics2Context, type Varlytics2State, type Varlytics2Actions } from './varlytics2Context';
import { useVarlyticsSpecialSimulation } from '@/api/varlytics';

const getInitialState = (): Varlytics2State => {
  return {
    showSideNav: true,
    searchValue: '',
    selectedQuery: '',
    simulationData: null,
    isLoading: false,
    error: null,
  };
};

function varlytics2Reducer(state: Varlytics2State, action: Varlytics2Actions): Varlytics2State {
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

export const Varlytics2Provider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(varlytics2Reducer, undefined, getInitialState);

  const { data, isLoading, error } = useVarlyticsSpecialSimulation(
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
    <Varlytics2Context.Provider value={{ state, dispatch }}>
      {children}
    </Varlytics2Context.Provider>
  );
};

