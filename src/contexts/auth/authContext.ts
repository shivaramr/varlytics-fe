// src/context/authContext.ts
import { createContext, useContext } from 'react';

export type AuthState = {
  isLoggedIn: boolean;
};

export type AuthAction = 
  | { type: 'LOGIN' }
  | { type: 'LOGOUT' };

export const AuthContext = createContext<{
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
} | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
