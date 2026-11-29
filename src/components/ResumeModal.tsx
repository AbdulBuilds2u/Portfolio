import React, { useState } from 'react';
import { X, FileDown, Printer, ZoomIn, ZoomOut, Check, Download } from 'lucide-react';
import { PERSONAL_DETAILS, EXPERIENCES } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [viewMode, setViewMode] = useState<'image' | 'text'>('image');
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = PERSONAL_DETAILS.resumeAssetPath;
    link.download = 'Abdul_Ghani_Graphic_Designer_Resume.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto"
    >
      <div className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-3xl bg-[#0c1524] border-2 border-cyan-500/40 shadow-[0_0_60px_rgba(0,229,255,0.25)] overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-cyan-500/20 bg-[#070e1a] gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <h3 className="text-base sm:text-lg font-bold text-white truncate font-['Outfit']">
              {PERSONAL_DETAILS.name} — Curriculum Vitae
            </h3>

            {/* Toggle view mode */}
            <div className="hidden sm:flex items-center p-0.5 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <button
                onClick={() => setViewMode('image')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'image'
                    ? 'bg-[#00e5ff] text-slate-950 font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Scan View
              </button>
              <button
                onClick={() => setViewMode('text')}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'text'
                    ? 'bg-[#00e5ff] text-slate-950 font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Text View
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            {viewMode === 'image' && (
              <div className="hidden md:flex items-center gap-1 mr-2 border-r border-slate-800 pr-3">
                <button
                  onClick={() => setZoomLevel(Math.max(0.7, zoomLevel - 0.2))}
                  className="p-1.5 rounded text-slate-400 hover:text-white cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-[#00e5ff] w-12 text-center">
                  {Math.round(zoomLevel * 100)}%
                </span>
                <button
                  onClick={() => setZoomLevel(Math.min(1.8, zoomLevel + 0.2))}
                  className="p-1.5 rounded text-slate-400 hover:text-white cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>
            )}

            <button
              onClick={handlePrint}
              className="p-2 sm:px-3 sm:py-1.5 rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Print Resume or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / PDF</span>
            </button>

            {/* Coral Download CV button */}
            <button
              onClick={handleDownload}
              className="px-4 py-1.5 rounded-lg bg-[#ff3b69] hover:bg-[#e02d58] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-md shadow-rose-950/40 transition-colors cursor-pointer"
            >
              {downloadSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  <span>Download CV</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors ml-1 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#060c15]">
          {viewMode === 'image' ? (
            <div className="flex justify-center items-start min-h-full">
              <div
                className="transition-transform duration-200 origin-top shadow-2xl rounded-2xl overflow-hidden border border-cyan-500/30 max-w-full"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <img
                  src={PERSONAL_DETAILS.resumeAssetPath}
                  alt="Abdul Ghani Resume"
                  className="max-w-full sm:max-w-2xl h-auto"
                />
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto bg-[#0c1524] p-8 rounded-2xl border border-cyan-500/30 space-y-8 text-slate-200">
              <div className="border-b border-cyan-500/20 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h1 className="text-3xl font-extrabold text-white font-['Outfit']">
                    {PERSONAL_DETAILS.name}
                  </h1>
                  <p className="text-sm font-semibold text-[#00e5ff]">
                    {PERSONAL_DETAILS.role}
                  </p>
                </div>
                <div className="text-xs space-y-1 text-slate-400 font-mono">
                  <div>{PERSONAL_DETAILS.phone}</div>
                  <div>{PERSONAL_DETAILS.email}</div>
                  <div>{PERSONAL_DETAILS.location}</div>
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-bold">
                  About Me
                </h2>
                <p className="text-sm leading-relaxed text-slate-300">
                  {PERSONAL_DETAILS.bio}
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-bold">
                  Experiences
                </h2>
                <div className="space-y-6">
                  {EXPERIENCES.map((exp) => (
                    <div key={exp.company} className="space-y-2">
                      <div className="flex flex-col sm:flex-row justify-between text-sm">
                        <span className="font-bold text-white">
                          {exp.role} <span className="text-[#00e5ff] font-normal">| {exp.company}</span>
                        </span>
                        <span className="text-xs font-mono text-cyan-400">{exp.period}</span>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                        {exp.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-800">
                <div className="space-y-3">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-bold">
                    Education
                  </h2>
                  {PERSONAL_DETAILS.education.map((edu) => (
                    <div key={edu.institution} className="text-xs">
                      <div className="font-semibold text-white">
                        {edu.degree} ({edu.status})
                      </div>
                      <div className="text-slate-400">{edu.institution} | {edu.period}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-bold">
                    Proficiencies
                  </h2>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {PERSONAL_DETAILS.skillsSummary.map((s) => (
                      <div key={s.name} className="flex justify-between p-2 rounded bg-slate-900 border border-slate-800">
                        <span>{s.name}</span>
                        <span className="font-mono text-[#00e5ff]">{s.score}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
