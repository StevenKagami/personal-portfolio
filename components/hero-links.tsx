"use client";

import { MailIcon, SocialIcon } from "@/components/icons";
import { usePortfolio } from "@/components/portfolio-provider";
import type { SocialLink } from "@/config/portfolio";

interface HeroLinksProps {
  socialLinks: SocialLink[];
  email: string;
}

export function HeroLinks({ socialLinks, email }: HeroLinksProps) {
  const { notify, copyText } = usePortfolio();

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-xs">
      {socialLinks.map((link) =>
        link.href ? (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => notify(link.toastMessage)}
            className="tactile scholar-link m-signal inline-flex items-center gap-1.5"
          >
            <SocialIcon icon={link.icon} className="w-3.5 h-3.5" />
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
            className="tactile scholar-link m-signal inline-flex items-center gap-1.5"
          >
            <SocialIcon icon={link.icon} className="w-3.5 h-3.5" />
            {link.label}
          </a>
        ),
      )}

      <button
        type="button"
        onClick={() => copyText(email, `Copied ${email}`)}
        className="tactile scholar-link m-signal inline-flex items-center gap-1.5"
      >
        <MailIcon className="w-3.5 h-3.5" />
        {email}
      </button>
    </div>
  );
}
