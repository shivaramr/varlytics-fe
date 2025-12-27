import { useReducer, useEffect, type ReactNode } from "react";
import { AuthContext, type AuthState, type AuthAction } from "./authContext";

const localStorageKey = "auth:isLoggedIn";

const getInitialState = (): AuthState => {
  // const stored = localStorage.getItem(localStorageKey);
  return {
    // isLoggedIn: stored === "true",
    isLoggedIn: true, // For development purposes only
  };
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case "LOGIN":
      return { isLoggedIn: true };
    case "LOGOUT":
      return { isLoggedIn: false };
    default:
      return state;
  }
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, undefined, getInitialState);

  useEffect(() => {
    localStorage.setItem(localStorageKey, String(state.isLoggedIn));
  }, [state.isLoggedIn]);

  return <AuthContext.Provider value={{ state, dispatch }}>{children}</AuthContext.Provider>;
};
