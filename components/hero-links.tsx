"use client";

import { MailIcon, SocialIcon } from "@/components/icons";
import { usePortfolio } from "@/components/portfolio-provider";
import type { SocialLink } from "@/config/portfolio";

interface HeroLinksProps {
  socialLinks: SocialLink[];
  email: string;
}

export function HeroLinks({ socialLinks, email }: HeroLinksProps) {
  const { notify } = usePortfolio();

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-y-1.5 text-xs">
      {socialLinks.map((link) =>
        link.href ? (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => notify(link.toastMessage)}
            className="tactile scholar-link m-signal inline-flex items-center gap-1.5 py-1 -my-1 sm:py-0 sm:my-0"
          >
            <SocialIcon icon={link.icon} className="w-3.5 h-3.5 shrink-0" />
            {link.label}
          </a>
        ) : (
          <a
            key={link.label}
            href={`#${link.label.toLowerCase()}`}
            onClick={(event) => {
              event.preventDefault();
              notify(link.toastMessage);
            }}
            className="tactile scholar-link m-signal inline-flex items-center gap-1.5 py-1 -my-1 sm:py-0 sm:my-0"
          >
            <SocialIcon icon={link.icon} className="w-3.5 h-3.5 shrink-0" />
            {link.label}
          </a>
        ),
      )}

      <a
        href={`mailto:${email}`}
        className="tactile scholar-link m-signal inline-flex items-center gap-1.5 py-1 -my-1 sm:py-0 sm:my-0 max-w-full min-w-0"
      >
        <MailIcon className="w-3.5 h-3.5 shrink-0" />
        <span className="break-all sm:break-normal">{email}</span>
      </a>
    </div>
  );
}
