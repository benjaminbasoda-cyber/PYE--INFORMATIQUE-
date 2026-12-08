import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Newspaper, Calendar, User, ArrowRight, X } from 'lucide-react';
import { NewsArticle } from '../../types';

export const NewsSection: React.FC = () => {
  const { news } = useApp();
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);

  return (
    <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-800 text-cyan-300 text-xs font-semibold mb-3">
          <Newspaper className="w-3.5 h-3.5 text-cyan-400" />
          <span>Actualités & Communiqués</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          La Vie du <span className="text-cyan-400">Campus PYE</span>
        </h2>
        <p className="text-sm text-slate-300 mt-2.5 leading-relaxed">
          Suivez les dernières nouvelles, événements technologiques, hackathons et partenariats du centre à Goma.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {news.map(item => (
          <article
            key={item.id}
            className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5 group"
          >
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold bg-cyan-500 text-slate-950">
                  {item.category}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-4 text-[11px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-cyan-400" />
                    {item.publishedAt}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3 text-cyan-400" />
                    {item.author}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {item.excerpt}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0">
              <button
                onClick={() => setSelectedArticle(item)}
                className="w-full py-2.5 rounded-xl border border-slate-800 group-hover:border-cyan-500/40 text-xs font-semibold text-slate-300 group-hover:text-cyan-400 transition flex items-center justify-center gap-2"
              >
                <span>Lire l'article complet</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="relative h-56 w-full">
              <img
                src={selectedArticle.coverImage}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="flex items-center gap-3 text-xs text-cyan-400 font-medium">
                <span>{selectedArticle.category}</span>
                <span>•</span>
                <span>{selectedArticle.publishedAt}</span>
                <span>•</span>
                <span>Par {selectedArticle.author}</span>
              </div>
              <h3 className="text-xl font-bold text-white">{selectedArticle.title}</h3>
              <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {selectedArticle.content}
              </p>
            </div>
            <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2 rounded-xl bg-cyan-400 text-slate-950 text-xs font-bold hover:bg-cyan-300"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
