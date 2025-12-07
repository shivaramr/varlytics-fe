// src/App.tsx

import { Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/auth/authProvider";
import {
  ProtectedRoute,
  PublicRoute,
  NavigateToCorrectRoute,
} from "./routes/RouteGuards";
import { appRoutes } from "./routes/routesConfig";
import { ToastProvider } from "./hooks";

import "./App.css";

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            {appRoutes.map(({ path, element, isPrivate }) => {
              const WrappedElement = isPrivate ? (
                <ProtectedRoute>
                  <Suspense fallback={<div>Loading...</div>}>
                    {element}
                  </Suspense>
                </ProtectedRoute>
              ) : (
                <PublicRoute>
                  <Suspense fallback={<div>Loading...</div>}>
                    {element}
                  </Suspense>
                </PublicRoute>
              );

              return <Route key={path} path={path} element={WrappedElement} />;
            })}

            <Route path="/" element={<NavigateToCorrectRoute />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
