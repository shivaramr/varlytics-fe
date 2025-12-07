import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/auth/authContext";
import DashboardLayout from "@/layouts/DashboardLayout";

// 🔒 Protects routes that require login
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { state } = useAuth();
  if (!state.isLoggedIn) {
    return <Navigate to="/login" replace />;
  }
  return <DashboardLayout>{children}</DashboardLayout>;
}

// 🚪 Redirects logged-in users away from public pages like /login
export function PublicRoute({ children }: { children: ReactNode }) {
  const { state } = useAuth();
  if (state.isLoggedIn) {
    return <Navigate to="/home" replace />;
  }
  return children;
}

// 📍 Redirect root "/" based on login status
export function NavigateToCorrectRoute() {
  const { state } = useAuth();
  return <Navigate to={state.isLoggedIn ? "/home" : "/login"} replace />;
}
