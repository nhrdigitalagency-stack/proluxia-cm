import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NOTED_ARTICLES } from '../data/quintessentiallyData';
import type { ArticleCategory, DivisionId, NotedArticle, RoutePage } from '../types/quintessentially';
import { ResilientImage } from './ResilientImage';

interface NotedViewProps {
  selectedArticle: NotedArticle | null;
  onSelectArticle: (article: NotedArticle | null) => void;
  onNavigateToService: (divisionId: DivisionId) => void;
  onNavigate: (page: RoutePage) => void;
}

const CATEGORIES: ArticleCategory[] = ['All', 'Travel', 'Culture', 'Gastronomy', 'Estates'];

export function NotedView({
  selectedArticle,
  onSelectArticle,
  onNavigateToService,
}: NotedViewProps) {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory>('All');

  const filteredArticles =
    activeCategory === 'All'
      ? NOTED_ARTICLES
      : NOTED_ARTICLES.filter((a) => a.category === activeCategory);

  if (selectedArticle) {
    return (
      <article className="bg-white text-[#191919] py-14 lg:py-20 px-5 md:px-10">
        <div className="max-w-[960px] mx-auto space-y-10">
          <button
            type="button"
            onClick={() => onSelectArticle(null)}
            className="inline-flex items-center gap-2 text-[13px] tracking-[0.12em] uppercase text-[#666666] hover:text-[#191919] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Noted</span>
          </button>

          <header className="space-y-5 border-b border-black/10 pb-8">
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#666666]">
              <span className="font-semibold uppercase tracking-[0.12em] text-[#191919]">
                {selectedArticle.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.city}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{selectedArticle.readTime}</span>
            </div>
            <h1 className="font-editorial text-[36px] lg:text-[54px] leading-[1.1]">
              {selectedArticle.title}
            </h1>
            <p className="text-[18px] text-[#666666] leading-[26px] max-w-3xl">
              {selectedArticle.deck}
            </p>
            <p className="text-[13px] text-[#666666]">By {selectedArticle.author}</p>
          </header>

          {selectedArticle.image && (
            <figure className="space-y-2.5">
              <div className="aspect-[16/9] overflow-hidden q-card-shadow bg-[#191919]">
                <ResilientImage
                  src={selectedArticle.image}
                  alt={selectedArticle.imageAlt || selectedArticle.title}
                  className="w-full h-full object-cover"
                  fallbackLabel={selectedArticle.title}
                />
              </div>
              <figcaption className="text-[13px] font-editorial italic text-[#666666]">
                {selectedArticle.figureCaption}
              </figcaption>
            </figure>
          )}

          <div className="max-w-prose mx-auto space-y-6 text-[17px] leading-[1.8] text-[#191919]">
            {selectedArticle.paragraphs.map((paragraph, idx) => (
              <p
                key={paragraph.slice(0, 24)}
                className={
                  idx === 0
                    ? 'first-letter:text-5xl first-letter:font-editorial first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:text-[#191919]'
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}

            <blockquote className="my-10 py-8 border-y border-black/15 font-editorial italic text-[24px] lg:text-[30px] leading-snug text-[#191919] text-center">
              “{selectedArticle.pullQuote}”
            </blockquote>
          </div>

          <div className="max-w-prose mx-auto pt-8 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-[12px] tracking-[0.14em] uppercase text-[#666666]">
                Curated Concierge Access
              </p>
              <p className="text-[15px] text-[#666666]">
                Speak with our specialists to arrange an experience featured in this guide.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateToService(selectedArticle.relatedDivision)}
              className="q-btn-black-outline shrink-0 inline-flex items-center gap-2"
            >
              <span>Arrange this experience</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <div className="bg-white text-[#191919]">
      <section className="bg-[#191919] text-[#F2F2F2] py-16 lg:py-20 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto space-y-4">
          <p className="text-[12px] tracking-[0.16em] uppercase text-[#AFAFAF]">
            Editorial · Noted
          </p>
          <h1 className="font-editorial text-[36px] lg:text-[54px] leading-[1.15]">
            Noted by Quintessentially
          </h1>
          <p className="text-[16px] leading-[24px] text-[#AFAFAF] max-w-2xl">
            Consistently connected to the most important global happenings, Quintessentially’s
            finger is on the pulse. Discover what’s new and now worldwide.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20 px-5 md:px-10">
        <div className="max-w-[1440px] mx-auto space-y-10">
          <div
            role="tablist"
            aria-label="Filter journal stories by category"
            className="flex flex-wrap items-center gap-2 border-b border-black/10 pb-6"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={isActive ? 'q-btn-dark-cutout' : 'q-btn-black-outline'}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                className="bg-white q-card-shadow flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="block w-full aspect-square overflow-hidden bg-[#191919]"
                    aria-label={article.title}
                  >
                    <ResilientImage
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-500"
                      fallbackLabel={article.title}
                    />
                  </button>
                  <div className="p-7 lg:p-9 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#666666]">
                      <span className="font-semibold text-[#191919]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.city}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="font-editorial text-[28px] leading-[1.2] text-[#191919]">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article)}
                        className="text-left hover:opacity-75 transition-opacity"
                      >
                        {article.title}
                      </button>
                    </h2>
                    <p className="text-[15px] text-[#666666] leading-[22px]">{article.deck}</p>
                  </div>
                </div>
                <div className="px-7 lg:px-9 pb-8">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="q-btn-black-outline"
                  >
                    Read article
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
