import { useReducer, type ReactNode } from 'react';
import { CommonContext, type CommonState, type CommonActions } from './commonContext';

const getInitialState = (): CommonState => {
  return {
    showSideNav: true,
    searchValue: '',
  };
};

function commonReducer(state: CommonState, action: CommonActions): CommonState {
  switch (action.type) {
    case 'TOGGLE_SIDENAV':
      return { ...state, showSideNav: !state.showSideNav };
    case 'SET_SEARCH_VALUE':
      return { ...state, searchValue: action.payload };
    default:
      return state;
  }
}

export const CommonProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(commonReducer, undefined, getInitialState);

  return (
    <CommonContext.Provider value={{ state, dispatch }}>
      {children}
    </CommonContext.Provider>
  );
};
