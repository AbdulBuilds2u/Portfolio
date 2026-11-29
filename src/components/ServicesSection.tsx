import React, { useState } from 'react';
import { SERVICES, ServiceItem } from '../data/portfolioData';
import { Sparkles, ArrowRight, Check, Clock, Layers, Eye, Maximize2, X, ExternalLink } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [lightboxImage, setLightboxImage] = useState<ServiceItem | null>(null);

  const activeService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  return (
    <section id="services" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="max-w-3xl mb-12 space-y-2">
        <div className="text-xs font-mono font-semibold tracking-wider text-[#00e5ff] uppercase flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00e5ff]" />
          <span>Services & Specializations</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-['Outfit']">
          Creative Services & Graphic Artistry
        </h2>
        <p className="text-sm text-slate-300">
          Professional design services taken directly from commercial client work. Click any service title below to preview the corresponding visual artwork, software tools, and deliverables.
        </p>
      </div>

      {/* Main Interactive Services Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: 8 Clickable Service Titles / Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {SERVICES.map((service, idx) => {
            const isSelected = service.id === selectedServiceId;

            return (
              <div
                key={service.id}
                onClick={() => setSelectedServiceId(service.id)}
                className={`group p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3 relative overflow-hidden ${
                  isSelected
                    ? 'border-[#00e5ff] bg-cyan-950/30 shadow-[0_0_25px_rgba(0,229,255,0.2)]'
                    : 'border-cyan-500/20 bg-[#0c1524] hover:border-cyan-400/60 hover:bg-[#0f1b2d]'
                }`}
              >
                {/* Active Indicator Strip */}
                {isSelected && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00b4d8] to-[#00e5ff]" />
                )}

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-400">0{idx + 1}</span>
                    <span className="text-[#00e5ff]">{service.category}</span>
                  </div>

                  {/* Title of Service (clicking triggers image change) */}
                  <h3
                    className={`text-base font-bold transition-colors font-['Outfit'] ${
                      isSelected ? 'text-[#00e5ff]' : 'text-white group-hover:text-[#00e5ff]'
                    }`}
                  >
                    {service.title}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {service.tagline}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#00e5ff]" />
                    <span>{service.turnaround}</span>
                  </span>

                  <span
                    className={`text-xs font-semibold flex items-center gap-1 transition-transform ${
                      isSelected ? 'text-[#00e5ff] translate-x-0.5' : 'text-slate-400 group-hover:text-white'
                    }`}
                  >
                    <span>View Image</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Column: Dynamic Visual Showcase for Selected Service */}
        <div className="lg:col-span-6 sticky top-24">
          <div className="rounded-3xl border-2 border-cyan-500/40 bg-[#0c1524] p-5 sm:p-7 shadow-[0_0_50px_rgba(0,229,255,0.18)] space-y-6 animate-in fade-in zoom-in-95 duration-300">
            {/* Service Title & Category Header */}
            <div className="flex items-start justify-between gap-4 border-b border-cyan-500/20 pb-4">
              <div>
                <div className="text-xs font-mono text-[#00e5ff] uppercase tracking-wider mb-1">
                  Active Service Preview · {activeService.category}
                </div>
                <h3 className="text-2xl font-black text-white font-['Outfit']">
                  {activeService.title}
                </h3>
              </div>

              <button
                onClick={() => setLightboxImage(activeService)}
                className="p-2 rounded-xl border border-cyan-500/30 bg-slate-900 text-[#00e5ff] hover:bg-cyan-500/20 transition-colors cursor-pointer shrink-0"
                title="Expand Fullscreen Image"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* The Image that appears on clicking the service title */}
            <div
              onClick={() => setLightboxImage(activeService)}
              className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-950 border border-cyan-500/30 group cursor-pointer shadow-lg"
            >
              <img
                src={activeService.image}
                alt={activeService.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1524]/80 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />

              {/* Click-to-enlarge overlay banner */}
              <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md border border-cyan-400/40 text-[11px] font-mono text-[#00e5ff] flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity">
                <Eye className="w-3.5 h-3.5" />
                <span>Click to Expand</span>
              </div>
            </div>

            {/* Service Scope & Description */}
            <div className="space-y-4">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeService.description}
              </p>

              {/* Tools & Turnaround */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mb-1">
                    <Layers className="w-3 h-3 text-[#00e5ff]" />
                    <span>Software Stack</span>
                  </div>
                  <div className="font-semibold text-white">
                    {activeService.software.join(' & ')}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mb-1">
                    <Clock className="w-3 h-3 text-[#00e5ff]" />
                    <span>Avg. Turnaround</span>
                  </div>
                  <div className="font-semibold text-[#00e5ff] font-mono">
                    {activeService.turnaround}
                  </div>
                </div>
              </div>

              {/* Key Deliverables */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#00e5ff] font-semibold">
                  Standard Commercial Deliverables
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  {activeService.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#00e5ff] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Direct CTA */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">
                  Guaranteed 100% Vector Quality
                </span>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#00e5ff] hover:bg-[#00cce6] text-slate-950 font-bold text-xs shadow-[0_0_15px_rgba(0,229,255,0.4)] transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <span>Commission {activeService.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Image Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div className="relative max-w-4xl w-full bg-[#0c1524] rounded-3xl border-2 border-cyan-500/40 p-4 sm:p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-cyan-500/20 pb-3">
              <div>
                <span className="text-xs font-mono text-[#00e5ff]">{lightboxImage.category}</span>
                <h4 className="text-xl font-bold text-white font-['Outfit']">
                  {lightboxImage.title}
                </h4>
              </div>

              <button
                onClick={() => setLightboxImage(null)}
                className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-800">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                className="w-full max-h-[70vh] object-contain mx-auto"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <span>Software: {lightboxImage.software.join(' / ')}</span>
              <a
                href="#contact"
                onClick={() => setLightboxImage(null)}
                className="px-4 py-2 rounded-lg bg-[#00e5ff] text-slate-950 font-bold hover:bg-[#00cce6] transition-colors"
              >
                Request Service
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
