import React, { useEffect, useRef, useState } from 'react';
import { PERSONAL_DETAILS, EXPERIENCES } from '../data/portfolioData';
import {
  Briefcase,
  GraduationCap,
  Globe,
  FileDown,
  Layers,
  Award,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

interface AboutSectionProps {
  onOpenResume: () => void;
}

const useInViewOnce = (threshold = 0.12) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible, threshold]);

  return { ref, isVisible };
};

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  const { ref, isVisible } = useInViewOnce(0.08);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delayMs}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`transition-[opacity,transform] duration-600 will-change-[opacity,transform] ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
};

const EXPERIENCE_IMPACT: Record<string, string> = {
  Tecvissta: 'Driving high-conversion campaign visuals, custom character illustrations, and full client identity suites.',
  'Creative Hive': 'Delivered zero-delay esports mascots, broadcast stream packs, and cross-platform brand packages.',
  'Freelance & Remote': 'Built viral creator thumbnails, social carousels, and print-ready vector files for global clients.',
};


const DISCIPLINE_GROUPS = [
  {
    index: '01',
    title: 'Creative Suite',
  },
  {
    index: '02',
    title: 'Character & Gaming Art',
  },
  {
    index: '03',
    title: 'Branding & Streaming',
  },
];

interface ChargedAdobeIconProps {
  variant: 'ai' | 'ps';
}

const ChargedAdobeIcon: React.FC<ChargedAdobeIconProps> = ({ variant }) => {
  const isAi = variant === 'ai';
  const label = isAi ? 'Ai' : 'Ps';
  const ariaLabel = isAi ? 'Adobe Illustrator' : 'Adobe Photoshop';
  const tileBg = isAi ? '#330000' : '#001E36';
  const accentHex = isAi ? '#FF9A00' : '#31A8FF';
  const floatClass = isAi
    ? 'animate-electric-float-left'
    : 'animate-electric-float-right';

  return (
    <div
      className="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center shrink-0 select-none"
      role="img"
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      {/* Pulsing radial plasma aura */}
      <div
        aria-hidden="true"
        className="absolute inset-2 rounded-full animate-electric-glow pointer-events-none blur-xl"
        style={{
          background: isAi
            ? 'radial-gradient(circle, rgba(255,154,0,0.42) 0%, rgba(0,229,255,0.28) 55%, transparent 78%)'
            : 'radial-gradient(circle, rgba(49,168,255,0.45) 0%, rgba(0,229,255,0.32) 55%, transparent 78%)',
        }}
      />

      {/* Outer rotating electric field ring */}
      <svg
        viewBox="0 0 160 160"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none animate-electric-ring-spin"
      >
        <circle
          cx="80"
          cy="80"
          r="70"
          fill="none"
          stroke="#00e5ff"
          strokeWidth="1.5"
          strokeDasharray="16 10 4 12"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle
          cx="80"
          cy="80"
          r="62"
          fill="none"
          stroke={accentHex}
          strokeWidth="1.25"
          strokeDasharray="10 18 3 14"
          strokeLinecap="round"
          opacity="0.65"
        />
      </svg>

      {/* Dynamic jagged lightning bolts crackling around the icon */}
      <svg
        viewBox="0 0 160 160"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{
          filter: 'drop-shadow(0 0 6px rgba(0, 229, 255, 0.95))',
        }}
      >
        {/* Top-left to top-right electric arc */}
        <path
          d="M28 48 L38 35 L46 40 L57 22 L68 29 L82 17 L95 26 L108 19 L118 33 L132 39"
          fill="none"
          stroke="#00e5ff"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-lightning-a"
        />
        {/* Bottom-left to bottom-right electric arc */}
        <path
          d="M26 112 L38 124 L49 119 L62 137 L74 130 L86 142 L99 131 L113 137 L123 122 L134 115"
          fill="none"
          stroke={accentHex}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-lightning-b"
        />
        {/* Left side vertical lightning bolt */}
        <path
          d="M20 62 L11 74 L21 80 L13 94 L23 102"
          fill="none"
          stroke="#cffafe"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-lightning-b"
        />
        {/* Right side vertical lightning bolt */}
        <path
          d="M140 58 L149 71 L139 79 L148 93 L137 103"
          fill="none"
          stroke="#00e5ff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-lightning-a"
        />
        {/* Corner spark nodes */}
        <circle cx="30" cy="36" r="2.2" fill="#ffffff" className="animate-electric-glow" />
        <circle cx="131" cy="38" r="2" fill="#00e5ff" className="animate-electric-glow" />
        <circle cx="130" cy="124" r="2.2" fill="#ffffff" className="animate-electric-glow" />
        <circle cx="29" cy="122" r="2" fill={accentHex} className="animate-electric-glow" />
      </svg>

      {/* Levitating Adobe Icon Tile */}
      <div
        className={`relative w-20 h-20 sm:w-22 sm:h-22 rounded-2xl flex items-center justify-center ${floatClass}`}
        style={{
          backgroundColor: tileBg,
          border: `2.5px solid ${accentHex}`,
          boxShadow: isAi
            ? '0 0 24px rgba(255,154,0,0.45), 0 0 38px rgba(0,229,255,0.32), inset 0 0 14px rgba(255,154,0,0.22)'
            : '0 0 24px rgba(49,168,255,0.48), 0 0 38px rgba(0,229,255,0.34), inset 0 0 14px rgba(49,168,255,0.22)',
        }}
      >
        <span
          aria-hidden="true"
          className="text-3xl sm:text-[34px] font-extrabold tracking-tight leading-none font-['Outfit']"
          style={{
            color: accentHex,
            textShadow: isAi
              ? '0 0 14px rgba(255, 154, 0, 0.55)'
              : '0 0 14px rgba(49, 168, 255, 0.6)',
          }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};

const WorkExperienceSection: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const pointerRef = useRef<{
    x: number;
    y: number;
    clientX: number;
    clientY: number;
    targetX: number;
    targetY: number;
    active: boolean;
  }>({
    x: 0,
    y: 0,
    clientX: 0,
    clientY: 0,
    targetX: 0,
    targetY: 0,
    active: false,
  });

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let rafId = 0;

    const tick = () => {
      const state = pointerRef.current;
      const stage = stageRef.current;
      if (!state.active || !stage) return;

      // Smoothly interpolate spotlight coordinates
      state.x += (state.targetX - state.x) * 0.24;
      state.y += (state.targetY - state.y) * 0.24;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${state.x - 3}px, ${state.y - 3}px, 0)`;
      }

      if (auraRef.current) {
        auraRef.current.style.background = `radial-gradient(150px circle at ${state.x}px ${state.y}px, rgba(0, 229, 255, 0.11), transparent 72%)`;
      }

      // Dynamically magnify text & content beneath/near the cursor
      const items = stage.querySelectorAll<HTMLElement>('[data-magnify-item]');
      const radius = 95;
      items.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const clampedX = Math.max(rect.left, Math.min(state.clientX, rect.right));
        const clampedY = Math.max(rect.top, Math.min(state.clientY, rect.bottom));
        const dx = state.clientX - clampedX;
        const dy = state.clientY - clampedY;
        const dist = Math.hypot(dx, dy);

        if (dist < radius) {
          const strength = 1 - dist / radius;
          const eased = strength * strength * (3 - 2 * strength);
          const scale = 1 + 0.065 * eased;
          el.style.transform = `scale(${scale.toFixed(4)})`;
          el.style.filter = `brightness(${(1 + 0.16 * eased).toFixed(3)})`;
        } else if (el.style.transform) {
          el.style.transform = '';
          el.style.filter = '';
        }
      });

      rafId = window.requestAnimationFrame(tick);
    };

    if (isHovered) {
      rafId = window.requestAnimationFrame(tick);
    } else if (stageRef.current) {
      const items = stageRef.current.querySelectorAll<HTMLElement>('[data-magnify-item]');
      items.forEach((el) => {
        el.style.transform = '';
        el.style.filter = '';
      });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isHovered]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    if (!pointerRef.current.active) {
      pointerRef.current.x = relX;
      pointerRef.current.y = relY;
    }

    pointerRef.current.targetX = relX;
    pointerRef.current.targetY = relY;
    pointerRef.current.clientX = e.clientX;
    pointerRef.current.clientY = e.clientY;
    pointerRef.current.active = true;

    if (!isHovered) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    pointerRef.current.active = false;
    setIsHovered(false);
  };

  return (
    <div id="experience" className="scroll-mt-24 space-y-6 pt-2">
      <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3.5 border-b border-cyan-500/25">
        <div className="space-y-1">
          <div className="text-xs font-mono font-semibold tracking-wider text-[#00e5ff] uppercase flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>02 · Career Trajectory</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white font-['Outfit']">
            Work Experience
          </h2>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-xs font-mono text-cyan-300 self-start sm:self-auto">
          <span className="w-2 h-2 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff] animate-pulse" />
          <span>Studio, Agency &amp; Global Freelance</span>
        </div>
      </RevealBlock>

      <RevealBlock delayMs={80}>
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative rounded-3xl p-1"
        >
          {/* Subtle ambient radial glow under the cursor */}
          <div
            ref={auraRef}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Transparent circular spotlight (~3px radius / 6px diameter) following cursor */}
          <div
            ref={spotlightRef}
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 left-0 z-30 w-[6px] h-[6px] rounded-full bg-transparent border-[1.5px] border-[#00e5ff] shadow-[0_0_12px_3px_rgba(0,229,255,0.65)] transition-opacity duration-200 will-change-transform hidden sm:block ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
            {EXPERIENCES.map((exp, idx) => {
              const isCurrent = exp.period.toLowerCase().includes('present');
              return (
                <article
                  key={exp.company}
                  className="group relative rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-[#0f1c30]/95 to-[#09111e]/98 p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_12px_36px_rgba(0,0,0,0.35)] hover:border-[#00e5ff]/65 hover:shadow-[0_16px_44px_rgba(0,229,255,0.16)] transition-all duration-300 overflow-hidden"
                >
                  {/* Top glowing accent strip */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-1 ${
                      isCurrent
                        ? 'bg-gradient-to-r from-[#00e5ff] via-cyan-300 to-transparent'
                        : 'bg-gradient-to-r from-cyan-500/70 via-slate-500/40 to-transparent'
                    }`}
                  />

                  <div className="space-y-4">
                    {/* Card Header Row: Index + Status Badge */}
                    <div className="flex items-center justify-between gap-3">
                      <span className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-400/35 flex items-center justify-center font-mono text-xs font-bold text-[#00e5ff] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                          isCurrent
                            ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-300'
                            : 'bg-slate-900/90 border-slate-700/80 text-slate-300'
                        }`}
                      >
                        {isCurrent && (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        )}
                        <span>{exp.type}</span>
                      </span>
                    </div>

                    {/* Role & Company Block */}
                    <div
                      data-magnify-item
                      className="space-y-1.5 origin-left transition-[transform,filter] duration-150 ease-out will-change-transform pr-3"
                    >
                      <h3 className="text-lg sm:text-xl font-extrabold text-white font-['Outfit'] leading-snug tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-bold text-[#00e5ff]">
                        {exp.company}
                      </div>
                    </div>

                    {/* Period Tag */}
                    <div
                      data-magnify-item
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950/85 border border-slate-800 text-xs font-mono text-slate-200 origin-left transition-[transform,filter] duration-150 ease-out will-change-transform"
                    >
                      <Calendar className="w-3.5 h-3.5 text-[#00e5ff] shrink-0" />
                      <span>{exp.period}</span>
                    </div>

                    {/* Impact Summary */}
                    <p
                      data-magnify-item
                      className="text-sm text-slate-200 font-medium leading-relaxed border-t border-slate-800/80 pt-3.5 origin-left transition-[transform,filter] duration-150 ease-out will-change-transform pr-3"
                    >
                      {EXPERIENCE_IMPACT[exp.company] || exp.bullets[0]}
                    </p>
                  </div>

                  {/* Readable Highlights List */}
                  <ul className="space-y-2.5 pt-1">
                    {exp.bullets.slice(0, 3).map((bullet) => (
                      <li
                        key={bullet}
                        data-magnify-item
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-300 leading-relaxed origin-left transition-[transform,filter] duration-150 ease-out will-change-transform pr-3"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00e5ff] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </RevealBlock>
    </div>
  );
};

interface TypedAboutDescriptionProps {
  text: string;
  active: boolean;
}

const TypedAboutDescription: React.FC<TypedAboutDescriptionProps> = ({
  text,
  active,
}) => {
  const [charCount, setCharCount] = useState<number>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return text.length;
    }
    return 0;
  });

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setCharCount(text.length);
      return;
    }

    if (!active) return;

    let timer: number;
    if (charCount < text.length) {
      timer = window.setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 24);
    } else {
      timer = window.setTimeout(() => {
        setCharCount(0);
      }, 5500);
    }

    return () => window.clearTimeout(timer);
  }, [active, charCount, text]);

  return (
    <div className="grid grid-cols-1">
      {/* Invisible full text to lock height and eliminate layout shift */}
      <p
        aria-hidden="true"
        className="col-start-1 row-start-1 invisible select-none pointer-events-none text-sm sm:text-base lg:text-lg leading-relaxed font-medium"
      >
        {text}|
      </p>

      {/* Live typed text with blinking cyan cursor */}
      <p className="col-start-1 row-start-1 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed font-medium">
        <span>{text.slice(0, charCount)}</span>
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[1.1em] ml-1 align-middle bg-[#00e5ff] shadow-[0_0_8px_#00e5ff] animate-pulse"
        />
      </p>
    </div>
  );
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenResume }) => {
  const { ref: aboutRef, isVisible: aboutVisible } = useInViewOnce(0.12);
  const { ref: skillsRef, isVisible: skillsVisible } = useInViewOnce(0.12);
  const [skillCycle, setSkillCycle] = useState<{ index: number; visible: boolean }>({
    index: 0,
    visible: true,
  });

  useEffect(() => {
    if (!skillsVisible) return;
    const totalSkills = PERSONAL_DETAILS.skillsSummary.length;
    const delay = skillCycle.visible ? 5000 : 1000;

    const timer = window.setTimeout(() => {
      setSkillCycle((prev) =>
        prev.visible
          ? { index: prev.index, visible: false }
          : { index: (prev.index + 1) % totalSkills, visible: true }
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [skillsVisible, skillCycle]);

  return (
    <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
      {/* ================================================================= */}
      {/* 01 · ABOUT SECTION                                                */}
      {/* ================================================================= */}
      <div id="about" ref={aboutRef} className="scroll-mt-24 space-y-6">
        <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-cyan-500/25">
          <div className="space-y-2">
            <div className="text-xs font-mono font-semibold tracking-wider text-[#00e5ff] uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00e5ff] shadow-[0_0_8px_#00e5ff]" />
              <span>01 · About</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-['Outfit']">
              Why Brands &amp; Creators Work With Me
            </h2>
            <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl pt-0.5">
              Not just designs—visuals that make you unforgettable.
              <br />
              Creative art, bold branding, and graphics crafted to bring your vision to life.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00e5ff]/10 border border-[#00e5ff]/45 text-xs sm:text-sm font-semibold text-[#00e5ff] hover:bg-[#00e5ff] hover:text-slate-950 shadow-[0_0_18px_rgba(0,229,255,0.15)] transition-all cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <FileDown className="w-4 h-4" />
            <span>Inspect Full Resume</span>
          </button>
        </RevealBlock>

        {/* Creative Identity & Typed Specialty Showcase */}
        <RevealBlock delayMs={60}>
          <div className="relative rounded-3xl border border-cyan-500/35 bg-gradient-to-br from-[#0f1e35]/95 via-[#0c1524]/98 to-[#070f1d]/95 p-6 sm:p-8 lg:p-10 shadow-[0_18px_50px_rgba(0,0,0,0.45)] overflow-hidden group hover:border-[#00e5ff]/60 transition-colors duration-300">
            {/* Ambient creative glow & subtle geometric highlights */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#00e5ff]/12 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-cyan-500/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#00e5ff] to-transparent opacity-80"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
              {/* Left 5 Cols: Enlarged Avatar + Name + Enlarged Subtitles */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center sm:items-center lg:items-start xl:items-center gap-5 text-center sm:text-left lg:text-left">
                <div className="relative shrink-0">
                  {/* Outer glowing halo ring */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#00e5ff]/45 via-cyan-400/20 to-[#00b4d8]/45 blur-md opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-[3px] border-[#00e5ff] bg-gradient-to-tr from-[#00b4d8] to-[#00e5ff] shadow-[0_0_26px_rgba(0,229,255,0.45)] group-hover:scale-[1.03] transition-transform duration-300">
                    <img
                      src={PERSONAL_DETAILS.avatarImagePath}
                      alt={PERSONAL_DETAILS.name}
                      className="w-full h-full object-cover object-top pt-1"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                      {PERSONAL_DETAILS.name}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-400/30 text-xs font-mono text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>Available for Hire</span>
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-[#00e5ff]">
                    {PERSONAL_DETAILS.role}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-300">
                    {PERSONAL_DETAILS.location}
                  </p>
                </div>
              </div>

              {/* Right 7 Cols: Animated Typing Description Stage */}
              <div className="lg:col-span-7 lg:border-l lg:border-cyan-500/25 lg:pl-8">
                <div className="rounded-2xl bg-slate-950/65 border border-cyan-500/20 p-5 sm:p-6 shadow-inner space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00e5ff]">
                    <span className="w-2 h-2 rounded-full bg-[#00e5ff] animate-pulse" />
                    <span>Creative Specialization</span>
                  </div>
                  <TypedAboutDescription
                    text={PERSONAL_DETAILS.tagline}
                    active={aboutVisible}
                  />
                </div>
              </div>
            </div>
          </div>
        </RevealBlock>
      </div>

      {/* ================================================================= */}
      {/* 02 · WORK EXPERIENCE (SEPARATE PROMINENT SECTION)                 */}
      {/* ================================================================= */}
      <WorkExperienceSection />

      {/* ================================================================= */}
      {/* 03 · EDUCATION & COMMUNICATION (SEPARATE DISTINCT SECTION)        */}
      {/* ================================================================= */}
      <div id="education" className="scroll-mt-24 space-y-5 pt-2">
        <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b border-cyan-500/20">
          <div className="space-y-1">
            <div className="text-xs font-mono font-semibold tracking-wider text-[#00e5ff] uppercase flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>03 · Academic Background</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-['Outfit']">
              Education &amp; Languages
            </h2>
          </div>
          <span className="text-xs font-mono text-cyan-400">
            Foundation &amp; Communication
          </span>
        </RevealBlock>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Education Cards (Left 8 Cols) */}
          <RevealBlock delayMs={80} className="lg:col-span-8">
            <div className="h-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PERSONAL_DETAILS.education.map((edu) => (
                <div
                  key={edu.institution}
                  className="rounded-2xl border border-cyan-500/25 bg-[#0c1524]/95 p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4 hover:border-cyan-400/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-[#00e5ff]" />
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-300">
                      {edu.period}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-bold text-white font-['Outfit']">
                      {edu.degree}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-mono">Status</span>
                    <span className="font-mono font-semibold text-[#00e5ff]">
                      {edu.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>

          {/* Languages Card (Right 4 Cols) */}
          <RevealBlock delayMs={140} className="lg:col-span-4">
            <div className="h-full rounded-2xl border border-cyan-500/25 bg-[#0c1524]/95 p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <h3 className="text-base font-bold text-white flex items-center gap-2 font-['Outfit']">
                  <Globe className="w-4 h-4 text-[#00e5ff]" />
                  <span>Communication</span>
                </h3>
                <span className="text-[11px] font-mono text-cyan-400">Languages</span>
              </div>

              <div className="space-y-2.5 my-auto">
                {PERSONAL_DETAILS.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between text-xs sm:text-sm py-2.5 px-3.5 rounded-xl bg-slate-950/75 border border-slate-800/90"
                  >
                    <span className="font-semibold text-white">{lang.name}</span>
                    <span className="text-xs font-mono text-[#00e5ff]">
                      {lang.proficiency}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 04 · COMPRESSED SKILLS MATRIX & DISCIPLINE IMPORTANCE             */}
      {/* ================================================================= */}
      <div id="skills" ref={skillsRef} className="scroll-mt-24 space-y-5">
        <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-cyan-500/20">
          <div className="space-y-1">
            <div className="text-xs font-mono font-semibold tracking-wider text-[#00e5ff] uppercase flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              <span>04 · Skills &amp; Mastery</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white font-['Outfit']">
              Core Strengths That Drive Results
            </h2>
          </div>
        </RevealBlock>

        {/* Centered Landscape Stage flanked by Electric-Charged Adobe Illustrator (Left) & Adobe Photoshop (Right) */}
        <div className="py-8 sm:py-10">
          <div className="grid grid-cols-2 md:flex md:flex-row items-center justify-center gap-6 md:gap-8 lg:gap-12">
            {/* Left: Animated Adobe Illustrator Icon */}
            <div className="order-1 md:order-1 justify-self-center">
              <ChargedAdobeIcon variant="ai" />
            </div>

            {/* Center: Single-Item Animated Skills Stage */}
            <div className="col-span-2 order-3 md:order-2 w-full md:flex-1 max-w-xl grid grid-cols-1">
              {PERSONAL_DETAILS.skillsSummary.map((skill, idx) => {
                const isActive =
                  skillsVisible && skillCycle.visible && skillCycle.index === idx;

                return (
                  <div
                    key={skill.name}
                    aria-hidden={!isActive}
                    style={{
                      transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    className={`col-start-1 row-start-1 min-h-[100px] sm:min-h-[112px] rounded-2xl border px-5 py-4 sm:px-7 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-center transition-[opacity,transform,border-color,box-shadow] duration-500 will-change-[opacity,transform] ${
                      isActive
                        ? 'opacity-100 translate-y-0 scale-100 border-[#00e5ff]/60 bg-[#0c1524]/95 shadow-[0_0_24px_rgba(0,229,255,0.14)]'
                        : 'opacity-0 translate-y-4 scale-[0.98] border-cyan-500/20 bg-[#0c1524]/95 pointer-events-none'
                    }`}
                  >
                    {/* Left: Compact Index Badge + Skill Name */}
                    <div className="sm:col-span-6 flex items-center gap-3.5">
                      <span className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/35 flex items-center justify-center font-mono text-xs font-bold text-[#00e5ff] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] tracking-tight leading-snug">
                        {skill.name}
                      </h3>
                    </div>

                    {/* Right: Score & Animated Progress Bar */}
                    <div className="sm:col-span-6 space-y-2">
                      <div className="flex items-baseline justify-end">
                        <span className="text-xl sm:text-2xl font-extrabold font-mono text-[#00e5ff] tabular-nums">
                          {skill.score}%
                        </span>
                      </div>

                      <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden border border-slate-800">
                        <div
                          style={{
                            transform: isActive
                              ? `scaleX(${skill.score / 100})`
                              : 'scaleX(0)',
                            transformOrigin: 'left',
                            transitionDelay: isActive ? '180ms' : '0ms',
                            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                          }}
                          className="w-full h-full rounded-full bg-gradient-to-r from-[#00b4d8] to-[#00e5ff] shadow-[0_0_8px_rgba(0,229,255,0.45)] transition-transform duration-700"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Animated Adobe Photoshop Icon */}
            <div className="order-2 md:order-3 justify-self-center">
              <ChargedAdobeIcon variant="ps" />
            </div>
          </div>
        </div>

        {/* 3 Skill Category Titles Only */}
        <RevealBlock delayMs={150}>
          <div className="rounded-2xl border border-cyan-500/25 bg-[#0c1524]/95 p-5 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 divide-y md:divide-y-0 md:divide-x divide-slate-800/80">
              {DISCIPLINE_GROUPS.map((group, idx) => (
                <div
                  key={group.index}
                  className={`${
                    idx > 0 ? 'pt-4 md:pt-0 md:pl-5' : ''
                  } flex items-center justify-center gap-2.5 py-1`}
                >
                  <Layers className="w-4 h-4 text-[#00e5ff] shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold text-white font-['Outfit'] tracking-tight">
                    {group.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};
