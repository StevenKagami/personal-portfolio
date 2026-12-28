"use client";

import { useState } from "react";
import { usePortfolio } from "@/components/portfolio-provider";
import { RevealBox } from "@/components/reveal-box";
import type { Publication } from "@/config/portfolio";

interface PublicationItemProps {
  publication: Publication;
  index: number;
}

export function PublicationItem({ publication, index }: PublicationItemProps) {
  const { notify, copyText } = usePortfolio();
  const [abstractOpen, setAbstractOpen] = useState(false);
  const [bibtexOpen, setBibtexOpen] = useState(false);

  const number = index + 1;
  const abstractId = `abs-${publication.id}`;
  const bibtexId = `bib-${publication.id}`;

  return (
    <article className="grid grid-cols-1 sm:grid-cols-[26px_minmax(0,1fr)] gap-1 sm:gap-3 items-baseline">
      <span className="m-mono text-xs m-stone select-none">[{number}]</span>
      <div className="min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-4">
          <h3 className="text-[14.5px] font-medium leading-snug m-ink m-0 safe-wrap">
            {publication.title}
          </h3>
          <span className="m-mono text-xs m-stone sm:whitespace-nowrap shrink-0">
            {publication.venue}
          </span>
        </div>

        <p className="text-[13px] m-stone mt-0.5 mb-0">{publication.authors}</p>

        <p className="text-[14px] leading-relaxed m-graphite mt-1.5 mb-0">
          {publication.summary}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-y-1.5 mt-2.5 sm:mt-2 text-xs m-mono">
          <button
            type="button"
            aria-expanded={abstractOpen}
            aria-controls={abstractId}
            onClick={() => setAbstractOpen((prev) => !prev)}
            className="tactile scholar-link m-signal py-1 -my-1 sm:py-0 sm:my-0"
          >
            {abstractOpen ? "Hide abstract" : "Abstract"}
          </button>

          <button
            type="button"
            aria-expanded={bibtexOpen}
            aria-controls={bibtexId}
            onClick={() => setBibtexOpen((prev) => !prev)}
            className="tactile scholar-link m-signal py-1 -my-1 sm:py-0 sm:my-0"
          >
            {bibtexOpen ? "Hide BibTeX" : "BibTeX"}
          </button>

          <button
            type="button"
            onClick={() =>
              copyText(publication.bibtex, `Copied BibTeX [${number}]`)
            }
            className="tactile scholar-link m-stone py-1 -my-1 sm:py-0 sm:my-0"
          >
            Copy citation
          </button>

          {publication.pdfUrl ? (
            <a
              href={publication.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => notify(publication.pdfToastMessage)}
              className="tactile scholar-link m-stone py-1 -my-1 sm:py-0 sm:my-0"
            >
              {publication.pdfLabel ?? "PDF"}
            </a>
          ) : (
            <a
              href={`#pdf-${publication.id}`}
              onClick={(event) => {
                event.preventDefault();
                notify(publication.pdfToastMessage);
              }}
              className="tactile scholar-link m-stone py-1 -my-1 sm:py-0 sm:my-0"
            >
              {publication.pdfLabel ?? "PDF"}
            </a>
          )}
        </div>

        <RevealBox id={abstractId} open={abstractOpen}>
          <p className="mt-2.5 mb-0 pl-3 sm:pl-3.5 py-2 text-[13.5px] leading-relaxed m-graphite border-l-2 m-rule m-tint rounded-r">
            {publication.abstract}
          </p>
        </RevealBox>

        <RevealBox id={bibtexId} open={bibtexOpen}>
          <pre className="mt-2.5 mb-0 p-3 rounded border m-rule m-tint m-mono text-[11.5px] sm:text-xs leading-relaxed m-graphite max-w-full overflow-x-auto code-scroll">
            {publication.bibtex}
          </pre>
        </RevealBox>
      </div>
    </article>
  );
}
