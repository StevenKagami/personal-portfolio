"use client";

import { usePortfolio } from "@/components/portfolio-provider";
import type { FooterNavItem, SocialLink } from "@/config/portfolio";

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
  const { notify, copyText } = usePortfolio();

  return (
    <footer className="border-t m-rule m-paper theme-surface">
      <div className="max-w-[660px] mx-auto px-5 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1.65fr)_minmax(0,0.85fr)_minmax(0,0.75fr)] gap-y-10 sm:gap-x-10 items-start">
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
          <div className="grid grid-cols-2 gap-x-8 sm:contents">
            <nav
              aria-label="Page sections"
              className="flex flex-col items-start gap-2.5 text-[13.5px] leading-snug"
            >
              {footer.sections.map((section) => (
                <a
                  key={section.href}
                  href={section.href}
                  className="tactile footer-link"
                >
                  {section.label}
                </a>
              ))}
            </nav>

            <nav
              aria-label="Contact and profiles"
              className="flex flex-col items-start gap-2.5 text-[13.5px] leading-snug"
            >
              <button
                type="button"
                onClick={() => copyText(email, `Copied ${email}`)}
                className="tactile footer-link text-left"
              >
                Email
              </button>

              {cv.href ? (
                <a
                  href={cv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => notify(cv.toastMessage)}
                  className="tactile footer-link"
                >
                  CV
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => notify(cv.toastMessage)}
                  className="tactile footer-link text-left"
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
                    className="tactile footer-link"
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
                    className="tactile footer-link"
                  >
                    {link.label}
                  </a>
                ),
              )}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
