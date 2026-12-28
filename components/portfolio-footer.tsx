"use client";

import { motion, useReducedMotion } from "motion/react";
import { usePortfolio } from "@/components/portfolio-provider";
import type { FooterNavItem, SocialLink } from "@/config/portfolio";
import { DURATION, EASE_OUT, SCROLL_VIEWPORT } from "@/lib/motion";

interface PortfolioFooterProps {
  fullName: string;
  email: string;
  cv: {
    label: string;
    href?: string;
    toastMessage: string;
  };
  socialLinks: SocialLink[];
  footer: {
    summary: string;
    copyright: string;
    updatedText: string;
    sections: FooterNavItem[];
  };
}

export function PortfolioFooter({
  fullName,
  email,
  cv,
  socialLinks,
  footer,
}: PortfolioFooterProps) {
  const { notify } = usePortfolio();
  const shouldReduceMotion = useReducedMotion();

  return (
    <footer className="border-t m-rule m-paper theme-surface">
      <motion.div
        className="max-w-[660px] mx-auto px-6 pt-12 pb-[calc(3rem+env(safe-area-inset-bottom,0px))] sm:pt-16 sm:pb-[calc(4rem+env(safe-area-inset-bottom,0px))]"
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{
          duration: shouldReduceMotion ? 0.18 : DURATION.row,
          ease: EASE_OUT,
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1.65fr)_minmax(0,0.85fr)_minmax(0,0.75fr)] gap-y-8 sm:gap-y-10 sm:gap-x-10 items-start">
          {/* Column 1: Author Identity & Colophon */}
          <div className="min-w-0">
            <a
              href="#top"
              className="m-display text-[17px] font-medium tracking-[-0.015em] m-ink inline-block tactile"
            >
              {fullName}
            </a>
            <p className="text-[13.5px] leading-[1.6] m-graphite mt-2.5 mb-0 max-w-[30ch]">
              {footer.summary}
            </p>
            <p className="text-xs m-stone mt-5 mb-0">
              &copy; {footer.copyright}
            </p>
          </div>

          {/* Columns 2 & 3: Single-Page Sections + Direct Links */}
          <div className="grid grid-cols-2 gap-x-6 sm:gap-x-8 sm:contents">
            <nav
              aria-label="Page sections"
              className="flex flex-col items-start gap-1 sm:gap-2.5 text-[13.5px] leading-snug"
            >
              {footer.sections.map((section) => (
                <a
                  key={section.href}
                  href={section.href}
                  className="tactile footer-link py-1 sm:py-0"
                >
                  {section.label}
                </a>
              ))}
            </nav>

            <nav
              aria-label="Contact and profiles"
              className="flex flex-col items-start gap-1 sm:gap-2.5 text-[13.5px] leading-snug"
            >
              <a
                href={`mailto:${email}`}
                className="tactile footer-link py-1 sm:py-0"
              >
                Email
              </a>

              {cv.href ? (
                <a
                  href={cv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile footer-link py-1 sm:py-0"
                >
                  CV
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => notify(cv.toastMessage)}
                  className="tactile footer-link text-left py-1 sm:py-0"
                >
                  CV
                </button>
              )}

              {socialLinks.map((link) =>
                link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => notify(link.toastMessage)}
                    className="tactile footer-link py-1 sm:py-0"
                  >
                    {link.label}
                  </a>
                ) : (
                  <a
                    key={link.label}
                    href={`#footer-${link.label.toLowerCase()}`}
                    onClick={(event) => {
                      event.preventDefault();
                      notify(link.toastMessage);
                    }}
                    className="tactile footer-link py-1 sm:py-0"
                  >
                    {link.label}
                  </a>
                ),
              )}
            </nav>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
