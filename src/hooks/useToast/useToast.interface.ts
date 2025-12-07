import type { ReactNode } from "react";
import type { AlertColor } from "@mui/material";

export interface ToastProviderProps {
  children: ReactNode;
}

export interface ToastOptions {
  message: string;
  severity: AlertColor;
  autoHideDuration?: number;
  onClose?: () => void;
  anchorOrigin?: {
    vertical: "top" | "bottom";
    horizontal: "left" | "center" | "right";
  };
  disableAutoHide?: boolean;
  action?: ReactNode;
}

export interface ToastState {
  open: boolean;
  message: string;
  severity: AlertColor;
  autoHideDuration: number;
  anchorOrigin: {
    vertical: "top" | "bottom";
    horizontal: "left" | "center" | "right";
  };
  action?: ReactNode;
  onClose?: () => void;
}

export interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
  hideToast: () => void;
  toastState: ToastState;
}

export interface UseToastReturn {
  showToast: (options: ToastOptions) => void;
  hideToast: () => void;
  toastState: ToastState;
  isVisible: boolean;
}
