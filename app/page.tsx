import Image from "next/image";
import { HeroLinks } from "@/components/hero-links";
import {
  HeroBeat,
  ScrollReveal,
  ScrollTimeline,
  ScrollTimelineItem,
  SectionHeading,
} from "@/components/motion-primitives";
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
      <main className="flex-1 w-full max-w-[660px] mx-auto px-6 pt-9 pb-20 sm:px-6 sm:pt-14">
        {/* 1. Hero & Reviewer Front-Matter */}
        <section>
          <HeroBeat
            role="lead"
            className="grid grid-cols-[72px_minmax(0,1fr)] sm:grid-cols-[104px_minmax(0,1fr)] gap-x-4 gap-y-4 sm:gap-x-6 sm:gap-y-0 items-center sm:items-start"
          >
            <div className="w-[72px] h-[72px] sm:w-[104px] sm:h-[104px] sm:row-span-2 rounded-full border m-rule m-tint overflow-hidden flex items-center justify-center shrink-0 select-none">
              {profile.avatar ? (
                <Image
                  src={profile.avatar}
                  alt={profile.fullName}
                  width={104}
                  height={104}
                  sizes="(min-width: 640px) 104px, 72px"
                  preload
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="m-display text-xl sm:text-2xl font-medium m-ink">
                  {profile.initials}
                </span>
              )}
            </div>

            <div className="min-w-0">
              <h1 className="m-display text-[24px] sm:text-[32px] font-medium tracking-[-0.02em] leading-[1.14] sm:leading-[1.12] m-ink safe-wrap m-0">
                {profile.fullName}
              </h1>
              <p className="text-[14px] sm:text-[14.5px] m-graphite mt-1 mb-0">
                {profile.role}
              </p>
              <p className="text-xs m-stone mt-0.5 mb-0">{profile.location}</p>
            </div>

            {/* Full-width on mobile so links breathe; aligns under identity on sm+ */}
            <div className="col-span-2 sm:col-span-1 sm:col-start-2 sm:mt-3 min-w-0">
              <HeroLinks
                socialLinks={profile.socialLinks}
                email={profile.email}
              />
            </div>
          </HeroBeat>

          <HeroBeat role="bio">
            <p className="text-[14.5px] leading-[1.7] m-graphite mt-5 sm:mt-6 mb-0">
              {profile.bio}
            </p>
          </HeroBeat>

          {/* 5-Second Reviewer Front-Matter Ledger */}
          <HeroBeat role="ledger">
            <dl className="mt-5 sm:mt-6 py-3.5 border-y m-rule flex flex-col gap-2.5 sm:gap-2 text-[13.5px]">
              {profile.frontMatter.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-1 sm:grid-cols-[126px_minmax(0,1fr)] gap-0.5 sm:gap-4 items-baseline"
                >
                  <dt className="text-xs m-stone">{item.label}</dt>
                  <dd className="m-0 m-ink safe-wrap">{item.value}</dd>
                </div>
              ))}
            </dl>
          </HeroBeat>
        </section>

        {/* 2. Publications (ACM/arXiv numbered entries) */}
        <section id="publications" className="mt-10 sm:mt-11 section-anchor">
          <SectionHeading title="Publications" />

          <div className="flex flex-col gap-6">
            {publications.map((publication, index) => (
              <ScrollReveal key={publication.id} index={index} distance={12}>
                <PublicationItem publication={publication} index={index} />
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 3. Experience (Hairline Vertical Timeline with scroll-linked spine) */}
        <section id="experience" className="mt-10 sm:mt-12 section-anchor">
          <SectionHeading title="Experience" className="mb-5 sm:mb-6" />

          <ScrollTimeline className="timeline flex flex-col gap-6 sm:gap-7">
            {experience.map((item) => (
              <ScrollTimelineItem
                key={`${item.role}-${item.organization}-${item.period}`}
                current={item.current}
                className="tl-item"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-4">
                  <div className="text-[14.5px] leading-snug min-w-0 safe-wrap">
                    <span className="font-medium m-ink">{item.role}</span>
                    <span className="m-stone">, {item.organization}</span>
                  </div>
                  <span
                    className={
                      item.current
                        ? "m-mono text-xs m-ink font-medium sm:whitespace-nowrap shrink-0"
                        : "m-mono text-xs m-stone sm:whitespace-nowrap shrink-0"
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
              </ScrollTimelineItem>
            ))}
          </ScrollTimeline>
        </section>

        {/* 4. Education */}
        <section id="education" className="mt-10 sm:mt-12 section-anchor">
          <SectionHeading title="Education" />

          <div className="flex flex-col gap-5">
            {education.map((item, index) => (
              <ScrollReveal
                key={`${item.degree}-${item.period}`}
                index={index}
                className="grid grid-cols-1 sm:grid-cols-[136px_minmax(0,1fr)] gap-0.5 sm:gap-4 items-baseline"
              >
                <span className="m-mono text-xs m-stone sm:whitespace-nowrap">
                  {item.period}
                </span>
                <div className="min-w-0">
                  <div className="text-[14px] font-medium m-ink safe-wrap">
                    {item.degree}
                  </div>
                  <div className="text-[13.5px] m-graphite mt-0.5 safe-wrap">
                    {item.institution}
                  </div>
                  {item.details ? (
                    <p className="text-[13px] leading-relaxed m-stone mt-1 mb-0">
                      {item.details}
                    </p>
                  ) : null}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 5. Credentials (Informative Typographic Ledger) */}
        <section id="credentials" className="mt-10 sm:mt-12 section-anchor">
          <SectionHeading title="Credentials" />

          <div className="flex flex-col gap-3.5 sm:gap-3">
            {credentials.map((item, index) => (
              <ScrollReveal
                key={`${item.title}-${item.issuer}`}
                index={index}
                distance={8}
                className="grid grid-cols-1 sm:grid-cols-[136px_minmax(0,1fr)] gap-0.5 sm:gap-4 items-baseline"
              >
                <span className="text-[13px] m-stone sm:whitespace-nowrap">
                  {item.issuer}
                </span>
                <div className="min-w-0 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <span className="text-[14px] font-medium leading-snug m-ink safe-wrap">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tactile scholar-link m-ink"
                      >
                        {item.title}
                      </a>
                    ) : (
                      item.title
                    )}
                  </span>
                  {item.period ? (
                    <span className="m-mono text-xs m-stone sm:whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  ) : null}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* 6. Technical Stack (2-Column Pill Matrix) */}
        <section id="stack" className="mt-10 sm:mt-12 section-anchor">
          <SectionHeading title="Technical stack" />

          <div className="flex flex-col gap-4 sm:gap-3">
            {technicalStack.map((group, index) => (
              <ScrollReveal
                key={group.category}
                index={index}
                distance={8}
                className="grid grid-cols-1 sm:grid-cols-[136px_minmax(0,1fr)] gap-2 sm:gap-4 items-baseline"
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
              </ScrollReveal>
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
