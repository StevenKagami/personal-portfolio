"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { CheckIcon } from "@/components/icons";

export type ThemeMode = "light" | "dark";

interface PortfolioContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  notify: (message: string) => void;
  copyText: (value: string, label: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return ctx;
}

export function PortfolioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: "Copied",
    visible: false,
  });
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    document.documentElement.style.colorScheme = theme;
    document.body.style.backgroundColor =
      theme === "dark" ? "#0d1014" : "#ffffff";
    document.body.style.color = theme === "dark" ? "#eceff4" : "#0e1116";
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const notify = useCallback((message: string) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 1900);
  }, []);

  const copyText = useCallback(
    (value: string, label: string) => {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        navigator.clipboard.writeText(value).catch(() => {});
      }
      notify(label);
    },
    [notify],
  );

  const value = useMemo(
    () => ({ theme, toggleTheme, notify, copyText }),
    [theme, toggleTheme, notify, copyText],
  );

  return (
    <PortfolioContext.Provider value={value}>
      <div
        id="page"
        className="monograph min-h-screen flex flex-col"
        data-theme={theme}
      >
        {children}

        {/* Copy Toast */}
        <div
          id="toast"
          className="copy-toast"
          role="status"
          aria-live="polite"
          data-show={toast.visible ? "true" : "false"}
        >
          <CheckIcon className="w-3.5 h-3.5 shrink-0" />
          <span>{toast.message}</span>
        </div>
      </div>
    </PortfolioContext.Provider>
  );
}
