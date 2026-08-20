"use client";

import { createContext, ReactNode, useContext, useRef, useState } from "react";

type ToastTone = "success" | "info" | "error";
type ToastContextValue = { showToast: (message: string, tone?: ToastTone) => void };
const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<{ message: string; tone: ToastTone } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const showToast = (message: string, tone: ToastTone = "success") => {
    window.clearTimeout(timer.current);
    setToast({ message, tone });
    timer.current = window.setTimeout(() => setToast(null), 3000);
  };
  return <ToastContext.Provider value={{ showToast }}>{children}{toast && <div className={`terminal-toast ${toast.tone}`} role="status"><span>{toast.tone === "error" ? "!" : "✓"}</span><p>{toast.message}</p><b>_</b></div>}</ToastContext.Provider>;
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}
