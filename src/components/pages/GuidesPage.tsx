import React from 'react';
import { ArrowRight, FileDown } from 'lucide-react';
import { GUIDE_ARTICLES, GuideArticle } from '../../data/siteData';

interface GuidesPageProps {
  onOpenArticle: (article: GuideArticle) => void;
  onOpenGuide: () => void;
}

export const GuidesPage: React.FC<GuidesPageProps> = ({ onOpenArticle, onOpenGuide }) => {
  return (
    <div className="page-fade">
      <section className="hero-stripe-canvas border-b border-slate-200 py-11 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand font-bold text-xs tracking-wide mb-2">Advisory Library</p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink mb-4 leading-tight">
            UAE Business Guides from Our Consultants
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            Clear, independent articles to help founders understand structures, tax readiness, and banking preparation in the UAE.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDE_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:border-brand/40 transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-video w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                    <span className="font-bold text-brand">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-ink mb-2 leading-snug">
                    {article.title}
                  </h2>
                  <p className="text-ink-muted text-sm leading-relaxed">{article.excerpt}</p>
                </div>
              </div>
              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <button
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-hover transition-colors cursor-pointer"
                >
                  <span>Read Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="spatial-glass rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-ink mb-1.5">
              Free Zone vs Mainland Comparison Guide (PDF)
            </h3>
            <p className="text-ink-muted text-sm max-w-xl">
              Download our complete summary comparing ownership, local market access, office needs, and corporate tax.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenGuide}
            className="shrink-0 px-7 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Download the Free Guide</span>
          </button>
        </div>
      </section>
    </div>
  );
};
