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

  const cvClasses =
    "cv-link py-1.5 text-[13px] font-medium tracking-[-0.005em] whitespace-nowrap";

  return (
    <header className="sticky top-0 z-20 border-b m-rule m-paper theme-surface">
      <div className="max-w-[660px] mx-auto px-5 h-14 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="m-display text-[15px] font-medium m-ink tracking-[-0.01em] select-none tactile"
        >
          {shortName}
        </a>

        <div className="flex items-center gap-4">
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
