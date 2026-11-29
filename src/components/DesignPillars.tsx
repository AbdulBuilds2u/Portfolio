import React, { useState } from 'react';
import { Type, Grid3X3, Feather, Sparkles } from 'lucide-react';
import { DESIGN_PILLARS } from '../data/portfolioData';

export const DesignPillars: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'typography' | 'composition' | 'vector'>('typography');
  const [fontKerning, setFontKerning] = useState<number>(0);
  const [showGridLines, setShowGridLines] = useState<boolean>(true);
  const [vectorDetailLevel, setVectorDetailLevel] = useState<'minimal' | 'balanced' | 'detailed'>('balanced');

  return (
    <section id="expertise" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="max-w-3xl mb-12 space-y-2">
        <div className="text-xs font-mono font-semibold tracking-wider text-[#00e5ff] uppercase flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00e5ff]" />
          <span>Design Philosophy & Studio Lab</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-['Outfit']">
          Signature Design Style & Pillars
        </h2>
        <p className="text-sm text-slate-300">
          A disciplined focus on typography, layout composition, and minimalist branding to engineer scalable vector identities.
        </p>
      </div>

      {/* 3 Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {DESIGN_PILLARS.map((pillar) => (
          <div
            key={pillar.id}
            className="p-6 sm:p-7 rounded-2xl border border-cyan-500/25 bg-[#0c1524] hover:border-[#00e5ff] transition-all flex flex-col justify-between space-y-4 shadow-sm hover:shadow-[0_0_25px_rgba(0,229,255,0.12)]"
          >
            <div className="space-y-3">
              <div className="text-xs font-mono text-[#00e5ff] tracking-wider">
                {pillar.tag}
              </div>
              <h3 className="text-xl font-bold text-white font-['Outfit']">
                {pillar.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {pillar.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-800 text-[11px] font-mono text-slate-400">
              {pillar.metrics}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Studio Playground */}
      <div className="rounded-3xl border border-cyan-500/30 bg-[#0c1524] p-6 sm:p-8 space-y-6 shadow-[0_0_40px_rgba(0,229,255,0.1)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cyan-500/20 pb-5">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#00e5ff]">
              Interactive Design Anatomy
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Live Vector & Typography Inspector
            </h3>
          </div>

          {/* Pillar Selector Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl">
            <button
              onClick={() => setActiveTab('typography')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'typography'
                  ? 'bg-[#00e5ff] text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span>Typography</span>
            </button>

            <button
              onClick={() => setActiveTab('composition')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'composition'
                  ? 'bg-[#00e5ff] text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid3X3 className="w-3.5 h-3.5" />
              <span>Composition</span>
            </button>

            <button
              onClick={() => setActiveTab('vector')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'vector'
                  ? 'bg-[#00e5ff] text-slate-950 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Feather className="w-3.5 h-3.5" />
              <span>Minimal Marks</span>
            </button>
          </div>
        </div>

        {/* Playground Canvas */}
        <div className="min-h-[260px] rounded-2xl bg-[#060c15] p-6 sm:p-8 flex items-center justify-center relative overflow-hidden border border-cyan-500/20">
          {activeTab === 'typography' && (
            <div className="w-full max-w-xl text-center space-y-4">
              <div
                className="font-extrabold text-white transition-all tracking-normal"
                style={{ letterSpacing: `${fontKerning}px` }}
              >
                <div className="text-4xl sm:text-5xl lg:text-6xl font-['Outfit'] uppercase bg-clip-text text-transparent bg-gradient-to-r from-white via-cyan-200 to-[#00e5ff]">
                  ABDUL GHANI
                </div>
                <div className="text-xs sm:text-sm font-mono text-[#00e5ff] tracking-widest mt-1">
                  DIGITAL ARTIST & GRAPHIC DESIGNER
                </div>
              </div>

              <div className="text-xs text-slate-400 max-w-md mx-auto pt-2">
                "Typography isn't merely selecting a typeface; it is balancing optical weight, rhythm, and legibility across all scales."
              </div>

              <div className="pt-4 max-w-xs mx-auto flex items-center gap-3">
                <span className="text-[11px] font-mono text-slate-400 shrink-0">Tracking:</span>
                <input
                  type="range"
                  min="-2"
                  max="8"
                  step="0.5"
                  value={fontKerning}
                  onChange={(e) => setFontKerning(parseFloat(e.target.value))}
                  className="w-full accent-[#00e5ff] cursor-pointer"
                />
                <span className="text-[11px] font-mono text-[#00e5ff] w-8 tabular-nums">
                  {fontKerning}px
                </span>
              </div>
            </div>
          )}

          {activeTab === 'composition' && (
            <div className="w-full max-w-2xl relative">
              {showGridLines && (
                <div className="absolute inset-0 grid grid-cols-6 grid-rows-3 gap-2 pointer-events-none opacity-40">
                  {Array.from({ length: 18 }).map((_, i) => (
                    <div key={i} className="border border-dashed border-cyan-500/40 rounded" />
                  ))}
                </div>
              )}

              <div className="relative z-10 grid grid-cols-12 gap-4 items-center p-4">
                <div className="col-span-8 p-4 rounded-xl bg-[#0c1524] border border-cyan-500/30 space-y-2">
                  <div className="text-xs font-mono text-[#00e5ff]">MODULAR RATIO 1.618</div>
                  <div className="text-lg font-bold text-white">Hierarchical Balance & Margin Cadence</div>
                  <p className="text-xs text-slate-400">
                    Asymmetric layouts engage viewers by establishing a commanding focal anchor backed by clean whitespace.
                  </p>
                </div>
                <div className="col-span-4 p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/40 text-center space-y-1">
                  <div className="text-2xl font-mono font-bold text-[#00e5ff] tabular-nums">60:30:10</div>
                  <div className="text-[11px] text-cyan-200">Color Equilibrium</div>
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={() => setShowGridLines(!showGridLines)}
                  className="text-xs font-mono text-[#00e5ff] hover:underline cursor-pointer"
                >
                  {showGridLines ? 'Hide Golden Grid Lines' : 'Show Golden Grid Lines'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'vector' && (
            <div className="w-full max-w-lg text-center space-y-6">
              <div className="flex items-center justify-center gap-8 py-2">
                <div className="relative w-28 h-28 rounded-2xl bg-slate-900 border border-cyan-500/30 flex items-center justify-center shadow-inner group">
                  <svg viewBox="0 0 100 100" className="w-16 h-16 text-[#00e5ff]">
                    {vectorDetailLevel === 'minimal' && (
                      <path
                        d="M20 80 L50 20 L80 80 Z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}
                    {vectorDetailLevel === 'balanced' && (
                      <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="50,15 85,75 15,75" stroke="#00e5ff" />
                        <polygon points="50,30 75,75 25,75" stroke="#38bdf8" />
                        <circle cx="50" cy="55" r="8" fill="#00e5ff" />
                      </g>
                    )}
                    {vectorDetailLevel === 'detailed' && (
                      <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="50,10 90,80 10,80" stroke="#00e5ff" />
                        <polygon points="50,25 80,80 20,80" stroke="#38bdf8" />
                        <polygon points="50,40 70,80 30,80" stroke="#818cf8" />
                        <circle cx="50" cy="60" r="6" fill="#00e5ff" />
                        <line x1="50" y1="10" x2="50" y2="80" stroke="#00e5ff" strokeDasharray="2 2" />
                      </g>
                    )}
                  </svg>
                  <div className="absolute -bottom-2 text-[10px] font-mono text-[#00e5ff] bg-slate-950 px-2 py-0.5 rounded border border-cyan-500/40">
                    {vectorDetailLevel === 'minimal' ? '12 Anchors' : vectorDetailLevel === 'balanced' ? '28 Anchors (Optimal)' : '72 Anchors'}
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-semibold text-white">
                  Anchor Point Optimization: Vector Reduction Craft
                </div>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  A great mark uses minimal anchor points so it scales infinitely from 16px favicons to building wraps.
                </p>
              </div>

              <div className="flex justify-center gap-2">
                {(['minimal', 'balanced', 'detailed'] as const).map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setVectorDetailLevel(lvl)}
                    className={`px-3 py-1 text-xs font-mono rounded-md border transition-colors cursor-pointer ${
                      vectorDetailLevel === lvl
                        ? 'border-[#00e5ff] bg-cyan-950/60 text-[#00e5ff] font-semibold'
                        : 'border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
