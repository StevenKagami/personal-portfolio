"use client";

import { MoonIcon, SunIcon } from "@/components/icons";
import { usePortfolio } from "@/components/portfolio-provider";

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

  return (
    <header
      className="sticky top-0 z-20 border-b m-rule"
      style={{ backgroundColor: "var(--m-paper)" }}
    >
      <div className="max-w-[660px] mx-auto px-5 h-14 flex items-center justify-between gap-4">
        <span className="m-display text-[15px] font-medium m-ink tracking-[-0.01em] select-none">
          {shortName}
        </span>

        <div className="flex items-center gap-2">
          {cv.href ? (
            <a
              href={cv.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => notify(cv.toastMessage)}
              className="tactile subtle-btn px-2.5 py-1 rounded-md text-xs m-mono m-stone border m-rule whitespace-nowrap inline-flex items-center"
            >
              {cv.label}
            </a>
          ) : (
            <button
              type="button"
              onClick={() => notify(cv.toastMessage)}
              className="tactile subtle-btn px-2.5 py-1 rounded-md text-xs m-mono m-stone border m-rule whitespace-nowrap"
            >
              {cv.label}
            </button>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light and dark theme"
            aria-pressed={theme === "dark"}
            className="tactile subtle-btn icon-hit border m-rule m-stone"
          >
            <MoonIcon
              className={theme === "dark" ? "w-3.5 h-3.5 hidden" : "w-3.5 h-3.5"}
            />
            <SunIcon
              className={theme === "light" ? "w-3.5 h-3.5 hidden" : "w-3.5 h-3.5"}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
