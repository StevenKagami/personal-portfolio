"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { MoonIcon, SunIcon } from "@/components/icons";
import { usePortfolio } from "@/components/portfolio-provider";
import { DURATION, EASE_OUT, SCROLL_SPRING } from "@/lib/motion";

interface PortfolioHeaderProps {
  shortName: string;
  cv: {
    label: string;
    href?: string;
    toastMessage: string;
  };
}

export function PortfolioHeader({ shortName, cv }: PortfolioHeaderProps) {
  const { theme, toggleTheme, notify } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const progressOpacity = useTransform(scrollY, [0, 32], [0, 1]);
  const brandOpacity = useTransform(scrollY, [40, 120], [0.76, 1]);

  const cvClasses =
    "cv-link py-1.5 text-[13px] font-medium tracking-[-0.005em] whitespace-nowrap";

  return (
    <header className="sticky top-0 z-20 border-b m-rule header-surface theme-surface">
      <div className="max-w-[660px] mx-auto px-6 h-14 flex items-center justify-between gap-3 sm:gap-4">
        <motion.a
          href="#top"
          style={shouldReduceMotion ? undefined : { opacity: brandOpacity }}
          className="m-display text-[15px] font-medium m-ink tracking-[-0.01em] select-none tactile min-w-0 truncate"
        >
          {shortName}
        </motion.a>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {cv.href ? (
            <a
              href={cv.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cvClasses}
            >
              {cv.label}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => notify(cv.toastMessage)}
              className={cvClasses}
            >
              {cv.label}
            </button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            aria-pressed={theme === "dark"}
            className="tactile subtle-btn icon-hit m-stone"
          >
            <span className="relative inline-flex items-center justify-center w-3.5 h-3.5">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={theme}
                  className="inline-flex items-center justify-center"
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.9,
                          rotate: theme === "dark" ? -25 : 25,
                          filter: "blur(2px)",
                        }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.9,
                          rotate: theme === "dark" ? 25 : -25,
                          filter: "blur(2px)",
                        }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.14 : DURATION.ui,
                    ease: EASE_OUT,
                  }}
                >
                  {theme === "dark" ? (
                    <SunIcon className="w-3.5 h-3.5" />
                  ) : (
                    <MoonIcon className="w-3.5 h-3.5" />
                  )}
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
        </div>
      </div>

      {/* Subtle scroll-linked reading progress hairline */}
      <motion.div
        aria-hidden="true"
        className="reading-progress"
        style={{
          scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
          opacity: shouldReduceMotion ? 1 : progressOpacity,
        }}
      />
    </header>
  );
}
