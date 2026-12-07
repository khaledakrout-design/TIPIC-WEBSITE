import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { NEWS_ARTICLES, type NewsArticle } from '../data/tipicData';
import { MaritimeImage } from './MaritimeImage';

interface NewsSectionProps {
  onSelectArticle: (article: NewsArticle) => void;
}

export const NewsSection: React.FC<NewsSectionProps> = ({ onSelectArticle }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Port Operations', 'Maritime Regulations', 'Port Infrastructure'];
  const filteredArticles =
    selectedCategory === 'All'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((a) => a.category === selectedCategory);

  return (
    <section id="news" className="py-16 lg:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-semibold text-[#63c6e4] mb-2">News &amp; Media</p>
            <h2 className="font-display font-bold text-[#084681] text-3xl sm:text-4xl tracking-tight">
              News &amp; Articles
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#8197a5] max-w-xl">
              Stay updated with the latest maritime circulars, Tunisian port regulations, and TIPIC field interventions.
            </p>
          </div>

          {/* Interactive category filter bar */}
          <div
            role="group"
            aria-label="Filter maritime articles"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#f1f4f6] rounded-xl self-start md:self-auto"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] ${
                    active
                      ? 'bg-white text-[#084681] shadow-sm font-semibold'
                      : 'text-[#8197a5] hover:text-[#084681]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {filteredArticles.map((article, idx) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl bg-white border border-[#dbdfe2]/70 shadow-[0_10px_30px_-14px_rgba(8,70,129,0.1)] hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#f1f4f6]">
                <MaritimeImage
                  src={article.image}
                  alt={article.title}
                  objectPosition={article.imagePosition}
                  className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                  fallbackTitle={article.title}
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#8197a5] mb-3">
                    <span className="font-medium text-[#2a5f92] whitespace-nowrap">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">{article.date}</span>
                    <span aria-hidden="true">·</span>
                    <span className="whitespace-nowrap">{article.readTime}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#084681] leading-snug group-hover:text-[#2a5f92] transition-colors">
                    {article.title}
                  </h3>
                </div>

                <div className="mt-6 pt-4 border-t border-[#dbdfe2]/50 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#084681] group-hover:text-[#63c6e4] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4] rounded"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    aria-label={`Read article: ${article.title}`}
                    className="w-10 h-10 rounded-full bg-[#084681] group-hover:bg-[#63c6e4] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#63c6e4]"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
