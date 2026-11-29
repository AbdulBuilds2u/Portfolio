import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_DETAILS } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-cyan-500/20 bg-[#050b14] text-slate-400 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
            <span className="text-lg font-bold text-white tracking-tight font-['Outfit']">
              Abdul Ghani
            </span>
            <span className="hidden sm:inline text-slate-600">·</span>
            <span className="text-xs text-slate-400">
              Digital Artist & Graphic Designer
            </span>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium">
            <a href="#home" className="hover:text-[#00e5ff] transition-colors">Home</a>
            <a href="#about" className="hover:text-[#00e5ff] transition-colors">About</a>
            <a href="#skills" className="hover:text-[#00e5ff] transition-colors">Skills</a>
            <a href="#work" className="hover:text-[#00e5ff] transition-colors">Portfolio</a>
            <a href="#contact" className="hover:text-[#00e5ff] transition-colors">Contact</a>
          </nav>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-lg border border-cyan-500/30 hover:border-[#00e5ff] hover:text-[#00e5ff] hover:shadow-[0_0_12px_rgba(0,229,255,0.3)] transition-all cursor-pointer"
            aria-label="Scroll back to top"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Abdul Ghani. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span>Karachi, Pakistan</span>
            <span aria-hidden="true" className="text-slate-700">·</span>
            <span className="text-[#00e5ff] font-medium">Available for Global Commissions</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
