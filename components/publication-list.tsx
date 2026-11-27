'use client';

import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';

export type PublicationEntry = {
  title: string;
  authors: string[];
  arxiv: string;
  arxivUrl: string;
  firstSubmitted: string;
  status: string;
  venue?: string;
  volume?: string;
  articleNumber?: string;
  pages?: string;
  publicationDate?: string;
  doi?: string;
  codeUrl?: string;
  topic: string;
};

type FilterMode = 'all' | 'published' | 'preprint';

function formatVenue(paper: PublicationEntry) {
  const baseVenue =
    paper.venue ===
    '2026 ACM/IEEE 53rd Annual International Symposium on Computer Architecture (ISCA)'
      ? 'International Symposium on Computer Architecture (ISCA)'
      : paper.venue || 'arXiv preprint';
  return `${baseVenue}${paper.volume ? ` ${paper.volume}` : ''}${
    paper.articleNumber ? `, ${paper.articleNumber}` : ''
  }${paper.pages ? `, pp. ${paper.pages}` : ''}`;
}

export function PublicationList({
  publications,
}: {
  publications: PublicationEntry[];
}) {
  const [open, setOpen] = useState(true);
  const [filter, setFilter] = useState<FilterMode>('all');

  const publishedCount = publications.filter((paper) => Boolean(paper.doi)).length;
  const preprintCount = publications.length - publishedCount;

  const visiblePublications = publications.filter((paper) => {
    if (filter === 'published') return Boolean(paper.doi);
    if (filter === 'preprint') return !paper.doi;
    return true;
  });

  const filterOptions: Array<{ id: FilterMode; label: string; count: number }> = [
    { id: 'all', label: 'All', count: publications.length },
    { id: 'published', label: 'Published', count: publishedCount },
    { id: 'preprint', label: 'Preprints', count: preprintCount },
  ];

  return (
    <Collapsible
      className="publication-list-alternative"
      id="publication-list"
      open={open}
      onOpenChange={setOpen}
    >
      <div className="publication-controls">
        <CollapsibleTrigger className="publication-list-toggle">
          All {publications.length} papers
          <ChevronDown size={15} aria-hidden="true" />
        </CollapsibleTrigger>
        <div
          className="segmented-control"
          role="tablist"
          aria-label="Filter publications"
        >
          {filterOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              role="tab"
              className="segmented-option"
              aria-selected={filter === option.id}
              onClick={() => {
                setFilter(option.id);
                if (!open) setOpen(true);
              }}
            >
              {option.label}
              <span className="segmented-count">{option.count}</span>
            </button>
          ))}
        </div>
      </div>

      <CollapsibleContent keepMounted>
        <ol className="publication-list">
          {visiblePublications.map((paper, index) => {
            const isLatestPreprint =
              filter === 'all' && index === 0 && paper.status === 'Preprint';
            return (
              <li
                id={`paper-${paper.arxiv}`}
                className={`publication ${
                  isLatestPreprint ? 'publication-featured' : ''
                }`}
                key={paper.arxiv}
              >
                <div className="publication-year">
                  {(paper.publicationDate || paper.firstSubmitted).slice(0, 4)}
                </div>
                <article>
                  <div className="publication-meta">
                    <span className={paper.doi ? 'venue' : 'preprint-label'}>
                      {formatVenue(paper)}
                    </span>
                    {isLatestPreprint && (
                      <>
                        <span className="meta-sep" aria-hidden="true">
                          ·
                        </span>
                        <span className="latest-label">Latest preprint</span>
                      </>
                    )}
                  </div>
                  <h3>
                    <a
                      href={
                        paper.doi
                          ? `https://doi.org/${paper.doi}`
                          : paper.arxivUrl
                      }
                    >
                      {paper.title}
                    </a>
                  </h3>
                  <p className="authors">
                    {paper.authors.map((author, i) => (
                      <span key={author}>
                        {i > 0 ? ', ' : ''}
                        {author === 'Yingjian Liu' ? (
                          <strong>{author}</strong>
                        ) : (
                          author
                        )}
                      </span>
                    ))}
                  </p>
                  <p className="paper-summary">{paper.topic}</p>
                  <div className="paper-links">
                    <a href={paper.arxivUrl}>
                      arXiv <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    {paper.doi && (
                      <a href={`https://doi.org/${paper.doi}`}>
                        Published paper{' '}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                    {paper.codeUrl && (
                      <a href={paper.codeUrl}>
                        Code <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </CollapsibleContent>
    </Collapsible>
  );
}
