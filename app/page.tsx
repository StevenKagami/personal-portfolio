import Image from "next/image";
import { HeroLinks } from "@/components/hero-links";
import { PortfolioFooter } from "@/components/portfolio-footer";
import { PortfolioHeader } from "@/components/portfolio-header";
import { PortfolioProvider } from "@/components/portfolio-provider";
import { PublicationItem } from "@/components/publication-item";
import { portfolioConfig } from "@/config/portfolio";

export default function Home() {
  const {
    profile,
    publications,
    experience,
    education,
    credentials,
    technicalStack,
    footer,
  } = portfolioConfig;

  return (
    <PortfolioProvider>
      {/* Minimal Single-Page Header (Zero Nav Tabs, Pure Utility) */}
      <PortfolioHeader shortName={profile.shortName} cv={profile.cv} />

      {/* Single-Column Monograph Landing Page (~660px) */}
      <main className="flex-1 w-full max-w-[660px] mx-auto px-5 pt-11 pb-20 sm:pt-14">
        {/* 1. Hero & Reviewer Front-Matter */}
        <section>
          <div className="flex items-start gap-5 sm:gap-6">
            <div className="w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] rounded-full border m-rule m-tint overflow-hidden flex items-center justify-center shrink-0 select-none">
              {profile.avatar ? (
                <Image
                  src={profile.avatar}
                  alt={profile.fullName}
                  width={104}
                  height={104}
                  sizes="(min-width: 640px) 104px, 88px"
                  preload
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="m-display text-2xl font-medium m-ink">
                  {profile.initials}
                </span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h1 className="m-display text-[28px] sm:text-[32px] font-medium tracking-[-0.02em] leading-[1.12] m-ink safe-wrap m-0">
                {profile.fullName}
              </h1>
              <p className="text-[14.5px] m-graphite mt-1 mb-0">
                {profile.role}
              </p>
              <p className="text-xs m-stone mt-0.5 mb-0">{profile.location}</p>

              {/* Quiet Icon + Text Links (Prussian Ink signal) */}
              <HeroLinks
                socialLinks={profile.socialLinks}
                email={profile.email}
              />
            </div>
          </div>

          <p className="text-[14.5px] leading-[1.7] m-graphite mt-6 mb-0">
            {profile.bio}
          </p>

          {/* 5-Second Reviewer Front-Matter Ledger */}
          <dl className="mt-6 py-3.5 border-y m-rule flex flex-col gap-2 text-[13.5px]">
            {profile.frontMatter.map((item) => (
              <div
                key={item.label}
                className="grid grid-cols-1 sm:grid-cols-[126px_minmax(0,1fr)] gap-0.5 sm:gap-4 items-baseline"
              >
                <dt className="text-xs m-stone">{item.label}</dt>
                <dd className="m-0 m-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 2. Publications (ACM/arXiv numbered entries) */}
        <section id="publications" className="mt-11 section-anchor">
          <div className="pb-2.5 mb-5 border-b m-rule">
            <h2 className="m-display text-[18px] font-medium m-ink m-0">
              Publications
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            {publications.map((publication, index) => (
              <PublicationItem
                key={publication.id}
                publication={publication}
                index={index}
              />
            ))}
          </div>
        </section>

        {/* 3. Experience (Hairline Vertical Timeline) */}
        <section id="experience" className="mt-12 section-anchor">
          <div className="pb-2.5 mb-6 border-b m-rule">
            <h2 className="m-display text-[18px] font-medium m-ink m-0">
              Experience
            </h2>
          </div>

          <div className="timeline flex flex-col gap-7">
            {experience.map((item) => (
              <div
                key={`${item.role}-${item.organization}-${item.period}`}
                className="tl-item"
              >
                <span
                  className="tl-dot"
                  data-current={item.current ? "true" : "false"}
                />
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-4">
                  <div className="text-[14.5px] leading-snug min-w-0 safe-wrap">
                    <span className="font-medium m-ink">{item.role}</span>
                    <span className="m-stone">, {item.organization}</span>
                  </div>
                  <span
                    className={
                      item.current
                        ? "m-mono text-xs m-ink font-medium whitespace-nowrap shrink-0"
                        : "m-mono text-xs m-stone whitespace-nowrap shrink-0"
                    }
                  >
                    {item.period}
                  </span>
                </div>

                {item.highlights && item.highlights.length === 1 ? (
                  <p className="text-[13.5px] leading-[1.65] m-graphite mt-2 mb-0">
                    {item.highlights[0]}
                  </p>
                ) : item.highlights && item.highlights.length > 1 ? (
                  <div className="mt-2 flex flex-col gap-2">
                    {item.highlights.map((highlight) => (
                      <p
                        key={highlight}
                        className="text-[13.5px] leading-[1.65] m-graphite m-0"
                      >
                        {highlight}
                      </p>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* 4. Education */}
        <section id="education" className="mt-12 section-anchor">
          <div className="pb-2.5 mb-5 border-b m-rule">
            <h2 className="m-display text-[18px] font-medium m-ink m-0">
              Education
            </h2>
          </div>

          <div className="flex flex-col gap-5">
            {education.map((item) => (
              <div
                key={`${item.degree}-${item.period}`}
                className="grid grid-cols-1 sm:grid-cols-[136px_minmax(0,1fr)] gap-0.5 sm:gap-4 items-baseline"
              >
                <span className="m-mono text-xs m-stone whitespace-nowrap">
                  {item.period}
                </span>
                <div className="min-w-0">
                  <div className="text-[14px] font-medium m-ink">
                    {item.degree}
                  </div>
                  <div className="text-[13.5px] m-graphite mt-0.5">
                    {item.institution}
                  </div>
                  {item.details ? (
                    <p className="text-[13px] leading-relaxed m-stone mt-1 mb-0">
                      {item.details}
                    </p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Credentials (Informative Typographic Ledger) */}
        <section id="credentials" className="mt-12 section-anchor">
          <div className="pb-2.5 mb-5 border-b m-rule">
            <h2 className="m-display text-[18px] font-medium m-ink m-0">
              Credentials
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {credentials.map((item) => (
              <div
                key={`${item.title}-${item.issuer}`}
                className="grid grid-cols-1 sm:grid-cols-[136px_minmax(0,1fr)] gap-0.5 sm:gap-4 items-baseline"
              >
                <span className="text-[13px] m-stone whitespace-nowrap">
                  {item.issuer}
                </span>
                <div className="min-w-0 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <span className="text-[14px] font-medium leading-snug m-ink">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile scholar-link m-signal"
                      >
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </span>
                  {item.period ? (
                    <span className="m-mono text-xs m-stone whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Technical Stack (2-Column Pill Matrix) */}
        <section id="stack" className="mt-12 section-anchor">
          <div className="pb-2.5 mb-5 border-b m-rule">
            <h2 className="m-display text-[18px] font-medium m-ink m-0">
              Technical stack
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {technicalStack.map((group) => (
              <div
                key={group.category}
                className="grid grid-cols-1 sm:grid-cols-[136px_minmax(0,1fr)] gap-1.5 sm:gap-4 items-baseline"
              >
                <span className="text-[13px] m-stone">{group.category}</span>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs font-medium px-2 py-0.5 rounded-[5px] border stack-pill"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Editorial 3-Column Footer */}
      <PortfolioFooter
        fullName={profile.fullName}
        email={profile.email}
        cv={profile.cv}
        socialLinks={profile.socialLinks}
        footer={footer}
      />
    </PortfolioProvider>
  );
}
