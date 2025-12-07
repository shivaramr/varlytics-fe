"use client";

import { useCallback } from "react";
import { useToastContext } from "./useToast.context";
import type { ToastOptions, UseToastReturn } from "./useToast.interface";

export function useToast(): UseToastReturn & {
  showSuccess: (message: string, options?: Partial<ToastOptions>) => void;
  showError: (message: string, options?: Partial<ToastOptions>) => void;
  showWarning: (message: string, options?: Partial<ToastOptions>) => void;
  showInfo: (message: string, options?: Partial<ToastOptions>) => void;
} {
  const { showToast, hideToast, toastState } = useToastContext();

  const showSuccess = useCallback((message: string, options?: Partial<ToastOptions>) => {
    showToast({ message, severity: "success", ...options });
  }, [showToast]);

  const showError = useCallback((message: string, options?: Partial<ToastOptions>) => {
    showToast({ message, severity: "error", autoHideDuration: 8000, ...options });
  }, [showToast]);

  const showWarning = useCallback((message: string, options?: Partial<ToastOptions>) => {
    showToast({ message, severity: "warning", autoHideDuration: 7000, ...options });
  }, [showToast]);

  const showInfo = useCallback((message: string, options?: Partial<ToastOptions>) => {
    showToast({ message, severity: "info", ...options });
  }, [showToast]);

  return {
    showToast,
    hideToast,
    toastState,
    isVisible: toastState.open,
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };
}

export class ToastUtils {
  private static toastFunction: ((options: ToastOptions) => void) | null = null;

  static register(showToast: (options: ToastOptions) => void) {
    ToastUtils.toastFunction = showToast;
  }

  static show(options: ToastOptions) {
    if (!ToastUtils.toastFunction) {
      console.warn("ToastUtils.show() called before ToastProvider is mounted");
      return;
    }
    ToastUtils.toastFunction(options);
  }

  static success(message: string, options?: Partial<ToastOptions>) {
    ToastUtils.show({ message, severity: "success", ...options });
  }

  static error(message: string, options?: Partial<ToastOptions>) {
    ToastUtils.show({ message, severity: "error", autoHideDuration: 8000, ...options });
  }

  static warning(message: string, options?: Partial<ToastOptions>) {
    ToastUtils.show({ message, severity: "warning", autoHideDuration: 7000, ...options });
  }

  static info(message: string, options?: Partial<ToastOptions>) {
    ToastUtils.show({ message, severity: "info", ...options });
  }
}
