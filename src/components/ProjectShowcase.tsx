import React, { useState, useMemo, useEffect } from 'react';
import { PROJECTS, Project } from '../data/portfolioData';
import {
  X,
  Layers,
  Palette,
  Type,
  Check,
  SlidersHorizontal,
  RotateCcw,
  ChevronUp,
  ChevronDown,
  Pause,
  Play,
} from 'lucide-react';

interface ProjectShowcaseProps {
  selectedProjectId: string | null;
  onSelectProject: (id: string | null) => void;
}

const CATEGORY_ORDER: string[] = [
  'Gaming & Mascot',
  'Characters & Art',
  'VTuber Character',
  'Robotic Characters',
  'Conceptual Banners',
  'Emotes & Overlay',
];

const STREAM_PACK_REGIONS: { label: string; clip: string }[] = [
  { label: 'Title Header', clip: 'inset(0% 18% 93% 18% round 4px)' },
  { label: 'Starting Soon', clip: 'inset(7% 46.2% 56.5% 2.3% round 6px)' },
  { label: 'Short Intermission', clip: 'inset(7% 2.2% 60.5% 53.8% round 6px)' },
  { label: 'Alert Ticker', clip: 'inset(39.5% 4% 51% 56% round 6px)' },
  { label: 'Webcam Overlay', clip: 'inset(44% 64% 26.5% 2.3% round 6px)' },
  { label: 'Stream Ending', clip: 'inset(44% 44.5% 41.5% 36% round 6px)' },
  { label: 'Be Right Back', clip: 'inset(59% 44.5% 26.5% 36% round 6px)' },
  { label: 'Stream Offline', clip: 'inset(74.5% 44.5% 9.5% 36% round 6px)' },
  { label: 'Just Chatting', clip: 'inset(49.5% 2% 19% 54% round 6px)' },
  { label: 'Channel Panels', clip: 'inset(74% 63.5% 3.5% 2.2% round 6px)' },
  { label: 'Event Alerts', clip: 'inset(81.5% 2% 3.5% 55.5% round 6px)' },
];

interface StreamPackAnimatedPreviewProps {
  src: string;
  title: string;
  isActive: boolean;
}

const StreamPackAnimatedPreview: React.FC<StreamPackAnimatedPreviewProps> = ({
  src,
  title,
  isActive,
}) => {
  const totalRegions = STREAM_PACK_REGIONS.length;
  const fullCompositeStep = totalRegions + 1;
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setStep(fullCompositeStep);
      return;
    }

    if (!isActive) {
      setStep(0);
      return;
    }

    let timeoutId: number;

    if (step === 0) {
      timeoutId = window.setTimeout(() => setStep(1), 220);
    } else if (step < totalRegions) {
      timeoutId = window.setTimeout(() => setStep((s) => s + 1), 310);
    } else if (step === totalRegions) {
      timeoutId = window.setTimeout(() => setStep(fullCompositeStep), 380);
    } else {
      timeoutId = window.setTimeout(() => setStep(0), 3200);
    }

    return () => window.clearTimeout(timeoutId);
  }, [step, isActive, totalRegions, fullCompositeStep]);

  const showFullComposite = step >= fullCompositeStep;

  return (
    <div className="w-full h-full flex items-center justify-center [container-type:size]">
      <div
        className="relative overflow-hidden rounded-lg group-hover:scale-[1.02] transition-transform duration-500"
        style={{
          width: 'min(100cqw, calc(100cqh * 1422 / 1106))',
          height: 'min(100cqh, calc(100cqw * 1106 / 1422))',
        }}
      >
        {/* Subtle ambient backdrop preserving original composition */}
        <img
          src={src}
          alt={title}
          className="absolute inset-0 w-full h-full object-contain opacity-15 brightness-75 select-none pointer-events-none"
          referrerPolicy="no-referrer"
        />

        {/* Sequential one-by-one element reveals from the single image */}
        {STREAM_PACK_REGIONS.map((region, idx) => {
          const isVisible = step > idx;
          return (
            <img
              key={region.label}
              src={src}
              alt=""
              aria-hidden="true"
              style={{ clipPath: region.clip }}
              className={`absolute inset-0 w-full h-full object-contain select-none pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-2.5 scale-[0.96]'
              }`}
              referrerPolicy="no-referrer"
            />
          );
        })}

        {/* Full seamless composite crossfade after all elements appear */}
        <img
          src={src}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-contain select-none pointer-events-none transition-opacity duration-700 ${
            showFullComposite ? 'opacity-100' : 'opacity-0'
          }`}
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
};

interface EmoteRegionSpec {
  label: string;
  portraitClip: string;
  labelClip: string;
  origin: string;
  animationClass: string;
}

interface EmotePackConfig {
  width: number;
  height: number;
  headerClip: string;
  stepDelayMs: number;
  holdMs: number;
  emotes: EmoteRegionSpec[];
}

const EMOTE_PACK_CONFIGS: Record<string, EmotePackConfig> = {
  'anime-reaction-emotes-pack': {
    width: 8531,
    height: 6224,
    headerClip: 'inset(0% 0% 71% 0%)',
    stepDelayMs: 280,
    holdMs: 5500,
    emotes: [
      {
        label: 'HAPPY',
        portraitClip: 'inset(29.2% 75.8% 46.2% 5.5% round 6px)',
        labelClip: 'inset(54% 75.8% 39.5% 5.5% round 4px)',
        origin: '15.5% 51%',
        animationClass: 'animate-emote-happy',
      },
      {
        label: 'TIRED',
        portraitClip: 'inset(29.2% 58.5% 46.2% 24.2% round 6px)',
        labelClip: 'inset(54% 58.5% 39.5% 24.2% round 4px)',
        origin: '32.8% 51%',
        animationClass: 'animate-emote-tired',
      },
      {
        label: 'CONFUSED',
        portraitClip: 'inset(29.2% 41.5% 46.2% 41.5% round 6px)',
        labelClip: 'inset(54% 41.5% 39.5% 41.5% round 4px)',
        origin: '50% 51%',
        animationClass: 'animate-emote-confused',
      },
      {
        label: 'EXCITED',
        portraitClip: 'inset(29.2% 24.2% 46.2% 58.5% round 6px)',
        labelClip: 'inset(54% 24.2% 39.5% 58.5% round 4px)',
        origin: '67% 51%',
        animationClass: 'animate-emote-excited',
      },
      {
        label: 'SHOCKED',
        portraitClip: 'inset(29.2% 5.5% 46.2% 75.8% round 6px)',
        labelClip: 'inset(54% 5.5% 39.5% 75.8% round 4px)',
        origin: '84.2% 51%',
        animationClass: 'animate-emote-shocked',
      },
      {
        label: 'LOVING',
        portraitClip: 'inset(62.2% 75.8% 12.4% 5.5% round 6px)',
        labelClip: 'inset(87.8% 75.8% 5.5% 5.5% round 4px)',
        origin: '15.5% 85%',
        animationClass: 'animate-emote-loving',
      },
      {
        label: 'CRYING',
        portraitClip: 'inset(62.2% 58.5% 12.4% 24.2% round 6px)',
        labelClip: 'inset(87.8% 58.5% 5.5% 24.2% round 4px)',
        origin: '32.8% 85%',
        animationClass: 'animate-emote-crying',
      },
      {
        label: 'SAD',
        portraitClip: 'inset(62.2% 41.5% 12.4% 41.5% round 6px)',
        labelClip: 'inset(87.8% 41.5% 5.5% 41.5% round 4px)',
        origin: '50% 85%',
        animationClass: 'animate-emote-sad',
      },
      {
        label: 'ANGRY',
        portraitClip: 'inset(62.2% 24.2% 12.4% 58.5% round 6px)',
        labelClip: 'inset(87.8% 24.2% 5.5% 58.5% round 4px)',
        origin: '67% 85%',
        animationClass: 'animate-emote-angry',
      },
      {
        label: 'LURKING',
        portraitClip: 'inset(62.2% 5.5% 12.4% 75.8% round 6px)',
        labelClip: 'inset(87.8% 5.5% 5.5% 75.8% round 4px)',
        origin: '84.2% 85%',
        animationClass: 'animate-emote-lurking',
      },
    ],
  },
  'spiderman-comic-emotes-pack': {
    width: 7121,
    height: 4770,
    headerClip: 'inset(0% 0% 64.5% 0%)',
    stepDelayMs: 520,
    holdMs: 5200,
    emotes: [
      {
        label: 'HYPE',
        portraitClip: 'inset(37% 65% 23.2% 5.5% round 6px)',
        labelClip: 'inset(77.5% 65% 8% 5.5% round 4px)',
        origin: '20.5% 74%',
        animationClass: 'animate-emote-hype',
      },
      {
        label: 'ANGRY',
        portraitClip: 'inset(35.3% 34.5% 23.2% 35.5% round 6px)',
        labelClip: 'inset(77.5% 34.5% 8% 35.5% round 4px)',
        origin: '50.5% 74%',
        animationClass: 'animate-emote-angry',
      },
      {
        label: 'HAPPY',
        portraitClip: 'inset(37% 5% 23.2% 66.5% round 6px)',
        labelClip: 'inset(77.5% 5% 8% 66.5% round 4px)',
        origin: '80.5% 74%',
        animationClass: 'animate-emote-happy',
      },
    ],
  },
};

interface EmotesAnimatedPreviewProps {
  projectId: string;
  src: string;
  title: string;
  isActive: boolean;
}

const EmotesAnimatedPreview: React.FC<EmotesAnimatedPreviewProps> = ({
  projectId,
  src,
  title,
  isActive,
}) => {
  const config = EMOTE_PACK_CONFIGS[projectId];
  const totalEmotes = config?.emotes.length ?? 0;
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    if (!config) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setStep(totalEmotes);
      return;
    }

    if (!isActive) {
      setStep(0);
      return;
    }

    let timeoutId: number;

    if (step === 0) {
      timeoutId = window.setTimeout(() => setStep(1), 180);
    } else if (step < totalEmotes) {
      timeoutId = window.setTimeout(() => setStep((s) => s + 1), config.stepDelayMs);
    } else {
      timeoutId = window.setTimeout(() => setStep(0), config.holdMs);
    }

    return () => window.clearTimeout(timeoutId);
  }, [step, isActive, totalEmotes, config]);

  if (!config) {
    return (
      <img
        src={src}
        alt={title}
        className="w-full h-full object-contain"
        referrerPolicy="no-referrer"
      />
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center [container-type:size]">
      <div
        className="relative overflow-hidden rounded-lg group-hover:scale-[1.02] transition-transform duration-500"
        style={{
          width: `min(100cqw, calc(100cqh * ${config.width} / ${config.height}))`,
          height: `min(100cqh, calc(100cqw * ${config.height} / ${config.width}))`,
        }}
      >
        {/* Ambient dimmed base preserving original sheet composition & frame */}
        <img
          src={src}
          alt={title}
          className="absolute inset-0 w-full h-full object-contain opacity-25 brightness-75 select-none pointer-events-none"
          referrerPolicy="no-referrer"
        />

        {/* Crisp header & top comic artwork preserved at full contrast */}
        <img
          src={src}
          alt=""
          aria-hidden="true"
          style={{ clipPath: config.headerClip }}
          className="absolute inset-0 w-full h-full object-contain select-none pointer-events-none"
          referrerPolicy="no-referrer"
        />

        {/* Sequential one-by-one emotes with expression-specific animation */}
        {config.emotes.map((emote, idx) => {
          const isVisible = step > idx;
          return (
            <React.Fragment key={emote.label}>
              {/* Emote expression slot: clip stays fixed while character animates inside */}
              <div
                style={{ clipPath: emote.portraitClip }}
                className={`absolute inset-0 pointer-events-none select-none transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
              >
                <img
                  src={src}
                  alt=""
                  aria-hidden="true"
                  style={{ transformOrigin: emote.origin }}
                  className={`w-full h-full object-contain ${
                    isVisible ? emote.animationClass : ''
                  }`}
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Matching expression label revealed smoothly underneath */}
              <img
                src={src}
                alt=""
                aria-hidden="true"
                style={{ clipPath: emote.labelClip }}
                className={`absolute inset-0 w-full h-full object-contain select-none pointer-events-none transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}
                referrerPolicy="no-referrer"
              />
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

interface CategoryGalleryRowProps {
  rowIndex: number;
  category: string;
  items: Project[];
  isModalOpen: boolean;
  onSelectProject: (id: string) => void;
}

const CategoryGalleryRow: React.FC<CategoryGalleryRowProps> = ({
  rowIndex,
  category,
  items,
  isModalOpen,
  onSelectProject,
}) => {
  const [sliderState, setSliderState] = useState<{
    previewIdx: number;
    galleryIndices: number[];
    returnedIdx: number | null;
  }>(() => ({
    previewIdx: 0,
    galleryIndices: items.map((_, i) => i).filter((i) => i !== 0),
    returnedIdx: null,
  }));
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  useEffect(() => {
    setSliderState({
      previewIdx: 0,
      galleryIndices: items.map((_, i) => i).filter((i) => i !== 0),
      returnedIdx: null,
    });
  }, [category, items.length]);

  useEffect(() => {
    if (items.length <= 1 || isPaused || isHovered || isModalOpen) return;
    const timer = window.setInterval(() => {
      setSliderState((prev) => {
        const nextIdx = (prev.previewIdx + 1) % items.length;
        const oldPreview = prev.previewIdx;
        const nextGallery = prev.galleryIndices.map((idx) =>
          idx === nextIdx ? oldPreview : idx
        );
        return {
          previewIdx: nextIdx,
          galleryIndices: nextGallery,
          returnedIdx: oldPreview,
        };
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [items.length, isPaused, isHovered, isModalOpen]);

  const selectPreviewIndex = (targetIdx: number) => {
    setSliderState((prev) => {
      if (targetIdx === prev.previewIdx || targetIdx < 0 || targetIdx >= items.length) {
        return prev;
      }
      const oldPreview = prev.previewIdx;
      const nextGallery = prev.galleryIndices.map((idx) =>
        idx === targetIdx ? oldPreview : idx
      );
      return {
        previewIdx: targetIdx,
        galleryIndices: nextGallery,
        returnedIdx: oldPreview,
      };
    });
  };

  const safePreviewIdx = sliderState.previewIdx < items.length ? sliderState.previewIdx : 0;
  const currentProject = items[safePreviewIdx];
  const visibleGalleryIndices = sliderState.galleryIndices
    .filter((idx) => idx < items.length && idx !== safePreviewIdx)
    .slice(0, 6);

  if (!currentProject) return null;

  const handlePrev = () => {
    selectPreviewIndex((safePreviewIdx - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    selectPreviewIndex((safePreviewIdx + 1) % items.length);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="rounded-3xl border border-cyan-500/25 bg-[#0c1524]/95 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.35)] hover:border-cyan-400/50 transition-colors duration-300"
    >
      {/* Category Row Header (matches Gaming & Mascot) */}
      <div className="px-5 sm:px-7 py-4 border-b border-cyan-500/20 bg-slate-950/50 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center font-mono text-xs font-bold text-[#00e5ff] tabular-nums shrink-0">
            {String(rowIndex + 1).padStart(2, '0')}
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] tracking-tight">
            {category}
          </h3>
        </div>

        {/* Vertical Slide Controls */}
        <div className="flex items-center gap-2 ml-auto">
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-cyan-300 tabular-nums">
            {safePreviewIdx + 1} / {items.length}
          </span>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-[#00e5ff] hover:border-cyan-500/40 transition-colors cursor-pointer"
                aria-label={isPaused ? `Resume ${category} auto-slide` : `Pause ${category} auto-slide`}
                title={isPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={handlePrev}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-[#00e5ff] hover:border-cyan-500/40 transition-colors cursor-pointer"
                aria-label={`Previous ${category} artwork`}
                title="Previous artwork (slide up)"
              >
                <ChevronUp className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-[#00e5ff] hover:border-cyan-500/40 transition-colors cursor-pointer"
                aria-label={`Next ${category} artwork`}
                title="Next artwork (slide down)"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main Two-Column Preview + 6-Image Gallery Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Side: Single Selected Character Preview with Smooth Vertical Sliding */}
        <div className="lg:col-span-7 relative bg-slate-950 overflow-hidden h-[360px] sm:h-[440px] lg:h-[500px] border-b lg:border-b-0 lg:border-r border-cyan-500/20">
          <div
            className="flex flex-col h-full w-full transition-transform duration-500 ease-out"
            style={{ transform: `translateY(-${safePreviewIdx * 100}%)` }}
          >
            {items.map((art) => (
              <div
                key={art.id}
                onClick={() => onSelectProject(art.id)}
                className="relative h-full w-full shrink-0 group cursor-pointer overflow-hidden bg-slate-950"
              >
                {art.id === 'mega-animated-streampack' ? (
                  <div className="w-full h-full p-2 sm:p-3 pb-16 sm:pb-20">
                    <StreamPackAnimatedPreview
                      src={art.image}
                      title={art.title}
                      isActive={art.id === currentProject.id}
                    />
                  </div>
                ) : EMOTE_PACK_CONFIGS[art.id] ? (
                  <div className="w-full h-full p-2 sm:p-3 pb-16 sm:pb-20">
                    <EmotesAnimatedPreview
                      projectId={art.id}
                      src={art.image}
                      title={art.title}
                      isActive={art.id === currentProject.id}
                    />
                  </div>
                ) : (
                  <img
                    src={art.image}
                    alt={art.title}
                    className="w-full h-full object-contain p-1.5 sm:p-2 group-hover:scale-[1.03] transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b14]/85 via-transparent to-slate-950/15 opacity-90 group-hover:opacity-75 transition-opacity pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Centered Large Bold Highlighted Animated Title at Bottom */}
          <div
            key={currentProject.id}
            className="absolute inset-x-0 bottom-0 z-10 px-12 pb-4 sm:pb-5 pt-16 bg-gradient-to-t from-[#050b14] via-[#050b14]/75 to-transparent pointer-events-none flex flex-col items-center text-center"
          >
            <div className="relative animate-character-title">
              <div
                aria-hidden="true"
                className="absolute -inset-x-6 -inset-y-2 rounded-full bg-[#00e5ff]/20 blur-xl pointer-events-none"
              />
              <h4 className="relative text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Outfit'] tracking-tight leading-tight drop-shadow-[0_4px_14px_rgba(0,0,0,0.95)]">
                <span className="bg-gradient-to-r from-white via-[#cffafe] to-[#00e5ff] bg-clip-text text-transparent">
                  {currentProject.title}
                </span>
              </h4>
            </div>
            <span
              aria-hidden="true"
              className="mt-2 h-[3px] w-28 sm:w-36 rounded-full bg-gradient-to-r from-transparent via-[#00e5ff] to-transparent shadow-[0_0_16px_rgba(0,229,255,0.95)] animate-character-bar"
            />
          </div>

          {/* Vertical Slide Indicator Dots along Right Edge */}
          {items.length > 1 && (
            <div
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2 p-1.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-cyan-500/25"
              aria-label={`${category} slide indicators`}
            >
              {items.map((art, idx) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => selectPreviewIndex(idx)}
                  aria-label={`View ${art.title}`}
                  title={art.title}
                  className={`w-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === safePreviewIdx
                      ? 'h-6 bg-[#00e5ff] shadow-[0_0_8px_rgba(0,229,255,0.75)]'
                      : 'h-2 bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Remaining 6 Images in 2 Rows × 3 Columns Gallery */}
        <div className="lg:col-span-5 p-5 sm:p-6 flex items-center">
          <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
            {visibleGalleryIndices.map((artIdx) => {
              const art = items[artIdx];
              if (!art) return null;
              const isReturning = sliderState.returnedIdx === artIdx;

              return (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => selectPreviewIndex(artIdx)}
                  className={`group/thumb relative rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-400/70 hover:shadow-[0_0_16px_rgba(0,229,255,0.2)] text-left transition-all duration-300 cursor-pointer bg-slate-950 ${
                    isReturning ? 'animate-character-return' : ''
                  }`}
                >
                  <div className="aspect-[6/5] bg-slate-950 overflow-hidden">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-full object-contain p-1 group-hover/thumb:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="px-2.5 py-1.5 bg-slate-950/90 border-t border-slate-800/80 text-[11px] font-medium text-slate-200 truncate">
                    {art.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  selectedProjectId,
  onSelectProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const { categories, categoryCounts, groupedByCategory } = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    const grouped: Record<string, Project[]> = {};

    for (const cat of CATEGORY_ORDER) {
      grouped[cat] = [];
    }

    for (const project of PROJECTS) {
      counts[project.category] = (counts[project.category] || 0) + 1;
      if (!grouped[project.category]) {
        grouped[project.category] = [];
      }
      grouped[project.category].push(project);
    }

    const ordered = [
      ...CATEGORY_ORDER.filter((cat) => (grouped[cat]?.length || 0) > 0),
      ...Object.keys(grouped).filter((cat) => !CATEGORY_ORDER.includes(cat) && grouped[cat].length > 0),
    ];

    return {
      categories: ['All', ...ordered],
      categoryCounts: counts,
      groupedByCategory: grouped,
    };
  }, []);

  const visibleCategories = useMemo(() => {
    if (activeFilter === 'All') {
      return categories.filter((c) => c !== 'All');
    }
    return categories.filter((c) => c === activeFilter);
  }, [activeFilter, categories]);

  const visibleProjectCount = useMemo(
    () =>
      visibleCategories.reduce(
        (total, cat) => total + (groupedByCategory[cat]?.length || 0),
        0
      ),
    [visibleCategories, groupedByCategory]
  );

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) || null,
    [selectedProjectId]
  );

  useEffect(() => {
    if (!activeProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSelectProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject, onSelectProject]);

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  return (
    <section id="work" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col gap-6 mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs font-mono font-semibold tracking-wider text-[#00e5ff] uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00e5ff]" />
              <span>Selected Portfolio · {categories.length - 1} Creative Categories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-['Outfit']">
              Recent Work &amp; Creative Projects
            </h2>
            <p className="text-sm text-slate-300 max-w-2xl">
              Explore all {categories.length - 1} specialized categories below. Each row slides vertically through its complete collection of artworks one by one.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-end text-xs font-mono text-slate-400 bg-[#0c1524] border border-cyan-500/20 px-3.5 py-2 rounded-xl shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#00e5ff]" />
            <span>
              <strong className="text-white tabular-nums">{visibleCategories.length}</strong>{' '}
              {visibleCategories.length === 1 ? 'Row' : 'Rows'} ·{' '}
              <strong className="text-white tabular-nums">{visibleProjectCount}</strong> Artworks
            </span>
            {activeFilter !== 'All' && (
              <button
                type="button"
                onClick={() => setActiveFilter('All')}
                className="ml-1 inline-flex items-center gap-1 text-[#00e5ff] hover:text-white transition-colors cursor-pointer"
                title={`Show all ${categories.length - 1} category rows`}
              >
                <RotateCcw className="w-3 h-3" />
                <span>All {categories.length - 1} Rows</span>
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Category Filter Bar */}
        <div
          role="group"
          aria-label="Filter portfolio category rows"
          className="flex flex-wrap items-center gap-2 p-2 rounded-2xl bg-[#0c1524]/95 border border-cyan-500/30 shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
        >
          {categories.map((category) => {
            const isActive = activeFilter === category;
            const count = categoryCounts[category] ?? 0;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs rounded-xl transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#00e5ff] text-slate-950 font-bold shadow-[0_0_16px_rgba(0,229,255,0.45)]'
                    : 'bg-slate-900/60 text-slate-300 font-medium border border-slate-800/80 hover:border-cyan-500/40 hover:text-white hover:bg-slate-900'
                }`}
              >
                <span>{category === 'All' ? `All ${categories.length - 1} Categories` : category}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] font-mono tabular-nums transition-colors ${
                    isActive
                      ? 'bg-slate-950/20 text-slate-950 font-bold'
                      : 'bg-slate-800 text-cyan-300'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 6 Category Rows */}
      <div className="space-y-8">
        {visibleCategories.map((category, idx) => {
          const resolvedRowIndex =
            activeFilter === 'All'
              ? idx
              : Math.max(0, categories.filter((c) => c !== 'All').indexOf(category));

          return (
            <CategoryGalleryRow
              key={category}
              rowIndex={resolvedRowIndex}
              category={category}
              items={groupedByCategory[category] || []}
              isModalOpen={Boolean(activeProject)}
              onSelectProject={(id) => onSelectProject(id)}
            />
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onSelectProject(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-slate-950/85 backdrop-blur-md overflow-y-auto"
        >
          {activeProject.category === 'Characters & Art' ? (
            <div className="relative w-full max-w-2xl rounded-3xl bg-[#0c1524] border border-cyan-500/40 shadow-[0_0_60px_rgba(0,229,255,0.2)] p-5 sm:p-6 space-y-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-xl sm:text-2xl font-bold text-white font-['Outfit'] truncate">
                  {activeProject.title}
                </h3>
                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="rounded-2xl overflow-hidden bg-slate-950 border border-cyan-500/25">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full max-h-[75vh] object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ) : (
            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0c1524] border-2 border-cyan-500/40 shadow-[0_0_60px_rgba(0,229,255,0.25)] p-6 sm:p-8 space-y-8 animate-in fade-in zoom-in-95 duration-200">
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-cyan-500/20 pb-5">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#00e5ff]">
                    <span>{activeProject.category}</span>
                    {activeProject.role && (
                      <>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span>{activeProject.role}</span>
                      </>
                    )}
                    {activeProject.year && (
                      <>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span className="tabular-nums text-slate-400">{activeProject.year}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit']">
                    {activeProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="p-2 rounded-lg bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Showcase Image */}
              <div className="rounded-2xl overflow-hidden bg-slate-950 border border-cyan-500/30">
                {activeProject.id === 'mega-animated-streampack' ? (
                  <div className="w-full h-[300px] sm:h-[420px] p-2 sm:p-3">
                    <StreamPackAnimatedPreview
                      src={activeProject.image}
                      title={activeProject.title}
                      isActive={true}
                    />
                  </div>
                ) : EMOTE_PACK_CONFIGS[activeProject.id] ? (
                  <div className="w-full h-[300px] sm:h-[420px] p-2 sm:p-3">
                    <EmotesAnimatedPreview
                      projectId={activeProject.id}
                      src={activeProject.image}
                      title={activeProject.title}
                      isActive={true}
                    />
                  </div>
                ) : (
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                    className={`w-full max-h-[460px] mx-auto ${
                      activeProject.category === 'VTuber Character' ||
                      activeProject.category === 'Robotic Characters' ||
                      activeProject.category === 'Conceptual Banners'
                        ? 'object-contain'
                        : 'object-contain sm:object-cover'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>

              {/* Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-semibold mb-2">
                      Project Overview
                    </h4>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {activeProject.description}
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                      <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-1">
                        Creative Challenge
                      </h5>
                      <p className="text-xs sm:text-sm text-slate-400">
                        {activeProject.challenge}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/40">
                      <h5 className="text-xs font-semibold text-[#00e5ff] uppercase tracking-wider mb-1">
                        Vector & Design Solution
                      </h5>
                      <p className="text-xs sm:text-sm text-cyan-100">
                        {activeProject.solution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6 border-t md:border-t-0 md:border-l border-cyan-500/20 md:pl-6">
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-semibold mb-2 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Software & Stack</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {(activeProject.software ?? []).map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 text-xs rounded-md bg-slate-900 text-slate-200 border border-slate-800 font-mono"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-semibold mb-2 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5" />
                      <span>Color Swatches</span>
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {(activeProject.colors ?? []).map((c) => (
                        <button
                          key={c.hex}
                          onClick={() => copyHex(c.hex)}
                          className="flex items-center gap-2 p-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:border-cyan-400 text-left text-xs transition-colors cursor-pointer"
                          title="Click to copy HEX"
                        >
                          <span
                            className="w-4 h-4 rounded shrink-0 border border-slate-700"
                            style={{ backgroundColor: c.hex }}
                          />
                          <div className="truncate">
                            <div className="font-mono text-[11px] text-white">
                              {copiedHex === c.hex ? 'Copied!' : c.hex}
                            </div>
                            <div className="text-[10px] text-slate-400 truncate">{c.name}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-semibold mb-2 flex items-center gap-1.5">
                      <Type className="w-3.5 h-3.5" />
                      <span>Typography</span>
                    </h4>
                    <p className="text-xs text-slate-300 font-mono bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                      {activeProject.typography}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#00e5ff] font-semibold mb-2">
                      Commercial Deliverables
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {(activeProject.deliverables ?? []).map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-[#00e5ff] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-cyan-500/20 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-400">
                  Created & Illustrated by Abdul Ghani
                </span>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => onSelectProject(null)}
                    className="px-4 py-2 text-xs font-medium rounded-lg border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href="#contact"
                    onClick={() => onSelectProject(null)}
                    className="px-5 py-2 text-xs font-bold rounded-lg bg-[#00e5ff] hover:bg-[#00cce6] text-slate-950 transition-colors shadow-[0_0_15px_rgba(0,229,255,0.4)]"
                  >
                    Commission Similar Project
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
