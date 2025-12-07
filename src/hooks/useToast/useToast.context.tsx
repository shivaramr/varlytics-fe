"use client";

import { createContext, useContext, useState, useCallback, useEffect, type SyntheticEvent } from "react";
import { Snackbar, Alert, Slide, type SlideProps } from "@mui/material";
import type { ToastContextValue, ToastState, ToastOptions, ToastProviderProps } from "./useToast.interface";


function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

const defaultToastState: ToastState = {
  open: false,
  message: "",
  severity: "info",
  autoHideDuration: 6000,
  anchorOrigin: { vertical: "bottom", horizontal: "right" },
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function ToastProvider({ children }: ToastProviderProps) {
  const [toastState, setToastState] = useState<ToastState>(defaultToastState);

  const showToast = useCallback((options: ToastOptions) => {
    setToastState({
      open: true,
      message: options.message,
      severity: options.severity,
      autoHideDuration: options.autoHideDuration ?? 6000,
      anchorOrigin: options.anchorOrigin ?? { vertical: "bottom", horizontal: "right" },
      action: options.action,
      onClose: options.onClose,
    });
  }, []);

  const hideToast = useCallback(() => {
    setToastState(prev => ({ ...prev, open: false }));
  }, []);

  const handleClose = useCallback((_event?: SyntheticEvent | Event, reason?: string) => {
    if (reason === "clickaway") return;
    if (toastState.onClose) toastState.onClose();
    hideToast();
  }, [toastState, hideToast]);

  const contextValue: ToastContextValue = { showToast, hideToast, toastState };

  useEffect(() => {
    import("./useToast").then(({ ToastUtils }) => {
      ToastUtils.register(showToast);
    });
  }, [showToast]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <Snackbar
        open={toastState.open}
        autoHideDuration={toastState.autoHideDuration}
        onClose={handleClose}
        anchorOrigin={toastState.anchorOrigin}
        TransitionComponent={SlideTransition}
        sx={{ zIndex: theme => theme.zIndex.snackbar }}
      >
        <Alert
          onClose={handleClose}
          severity={toastState.severity}
          variant="filled"
          action={toastState.action}
          sx={{ width: "100%", borderRadius: 0 }}
        >
          {toastState.message}
        </Alert>
      </Snackbar>
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useToastContext(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToastContext must be used within a ToastProvider");
  }
  return context;
}
