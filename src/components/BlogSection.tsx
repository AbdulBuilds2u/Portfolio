import React, { useState } from 'react';
import { BLOG_POSTS, BlogPost } from '../data/portfolioData';
import { ArrowUpRight, BookOpen, X, CheckCircle2, Bookmark } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <section id="blog" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="max-w-3xl mb-12 space-y-2">
        <div className="text-xs font-mono font-semibold tracking-wider text-[#00e5ff] uppercase flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00e5ff]" />
          <span>Design Insights & Writing</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-['Outfit']">
          Personal Perspectives on Vector Art & Brand Craft
        </h2>
        <p className="text-sm text-slate-300">
          Reflections on vector efficiency, esports identity systems, and the strategic psychology of whitespace.
        </p>
      </div>

      {/* 3 Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.id}
            onClick={() => setActivePost(post)}
            className="group cursor-pointer rounded-2xl border border-cyan-500/25 bg-[#0c1524] p-6 flex flex-col justify-between hover:border-[#00e5ff] transition-all duration-300 hover:shadow-[0_0_25px_rgba(0,229,255,0.12)] space-y-6"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#00e5ff]">
                <span>{post.category}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-400">{post.date}</span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="text-slate-400">{post.readTime}</span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-[#00e5ff] transition-colors leading-snug font-['Outfit']">
                {post.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-[#00e5ff]">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read Full Essay</span>
              </span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </article>
        ))}
      </div>

      {/* Reader Modal */}
      {activePost && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-slate-950/85 backdrop-blur-md overflow-y-auto"
        >
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0c1524] border-2 border-cyan-500/40 shadow-[0_0_60px_rgba(0,229,255,0.25)] p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-4 border-b border-cyan-500/20 pb-5">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-[#00e5ff]">
                  <span>{activePost.category}</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-slate-400">{activePost.date}</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-slate-400">{activePost.readTime}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight font-['Outfit']">
                  {activePost.title}
                </h3>
              </div>

              <button
                onClick={() => setActivePost(null)}
                className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-400 border-b border-slate-800/80 pb-3 font-mono">
              <span className="text-white font-semibold">Written by Abdul Ghani</span>
              <span aria-hidden="true">·</span>
              <span>Digital Artist & Graphic Designer</span>
            </div>

            <div className="space-y-4 text-slate-200 text-sm sm:text-base leading-relaxed">
              {activePost.content.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="p-5 rounded-2xl bg-cyan-950/30 border border-cyan-500/30 space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-bold flex items-center gap-2">
                <Bookmark className="w-3.5 h-3.5" />
                <span>Designer Takeaways</span>
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                {activePost.takeaways.map((takeaway, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00e5ff] shrink-0 mt-0.5" />
                    <span>{takeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-cyan-500/20 flex justify-end">
              <button
                onClick={() => setActivePost(null)}
                className="px-5 py-2 text-xs font-bold rounded-lg bg-[#00e5ff] hover:bg-[#00cce6] text-slate-950 transition-colors cursor-pointer"
              >
                Close Essay
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
