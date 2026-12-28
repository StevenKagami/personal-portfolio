"use client";

import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { DURATION, EASE_OUT } from "@/lib/motion";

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

function CopyToast({
  toast,
}: {
  toast: { id: number; message: string; visible: boolean };
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {toast.visible ? (
        <motion.div
          id="toast"
          key="copy-toast"
          className="copy-toast"
          role="status"
          aria-live="polite"
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 10, scale: 0.96 }
          }
          animate={
            shouldReduceMotion
              ? {
                  opacity: 1,
                  transition: { duration: 0.14, ease: EASE_OUT },
                }
              : {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: DURATION.enter, ease: EASE_OUT },
                }
          }
          exit={
            shouldReduceMotion
              ? {
                  opacity: 0,
                  transition: { duration: 0.12, ease: EASE_OUT },
                }
              : {
                  opacity: 0,
                  y: 10,
                  scale: 0.96,
                  transition: { duration: DURATION.fast, ease: EASE_OUT },
                }
          }
        >
          <svg
            key={`check-${toast.id}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="w-3.5 h-3.5 shrink-0"
          >
            <motion.path
              d="M20 6 9 17l-5-5"
              initial={shouldReduceMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: DURATION.enter, ease: EASE_OUT }}
            />
          </svg>

          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={toast.id}
              className="sm:whitespace-nowrap"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.fast, ease: EASE_OUT }}
            >
              {toast.message}
            </motion.span>
          </AnimatePresence>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function PortfolioProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [toast, setToast] = useState<{
    id: number;
    message: string;
    visible: boolean;
  }>({
    id: 0,
    message: "Copied",
    visible: false,
  });
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const bgColor = theme === "dark" ? "#0d1014" : "#ffffff";
    document.documentElement.style.colorScheme = theme;
    document.body.style.backgroundColor = bgColor;
    document.body.style.color = theme === "dark" ? "#eceff4" : "#0e1116";

    // Sync mobile browser status bar color with active in-app theme
    const themeMetas = document.querySelectorAll('meta[name="theme-color"]');
    if (themeMetas.length > 0) {
      themeMetas.forEach((meta) => meta.setAttribute("content", bgColor));
    } else {
      const meta = document.createElement("meta");
      meta.name = "theme-color";
      meta.content = bgColor;
      document.head.appendChild(meta);
    }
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
    setToast((prev) => ({ id: prev.id + 1, message, visible: true }));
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
    <MotionConfig reducedMotion="user" transition={{ ease: EASE_OUT }}>
      <PortfolioContext.Provider value={value}>
        <div
          id="top"
          className="monograph min-h-dvh flex flex-col"
          data-theme={theme}
        >
          {children}
          <CopyToast toast={toast} />
        </div>
      </PortfolioContext.Provider>
    </MotionConfig>
  );
}
