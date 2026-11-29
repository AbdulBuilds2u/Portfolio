import React, { useState, useEffect } from 'react';
import { PERSONAL_DETAILS } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
  onOpenProject: (projectId: string) => void;
}

const ROLES = [
  'Digital Artist',
  'Graphics Designer',
  'Vector Artist',
];

export const Hero: React.FC<HeroProps> = ({ onOpenResume: _onOpenResume, onOpenProject: _onOpenProject }) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingReady, setTypingReady] = useState(false);

  // Start typing once the role heading begins entering
  useEffect(() => {
    const startDelay = window.setTimeout(() => setTypingReady(true), 780);
    return () => window.clearTimeout(startDelay);
  }, []);

  // Continuous smooth typing effect across all roles
  useEffect(() => {
    if (!typingReady) return;
    const currentRole = ROLES[roleIndex];

    let timeout: number;

    if (!isDeleting && displayedText === currentRole) {
      timeout = window.setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && displayedText.length === 0) {
      timeout = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      }, 240);
    } else if (!isDeleting) {
      timeout = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 80);
    } else {
      timeout = window.setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 40);
    }

    return () => window.clearTimeout(timeout);
  }, [displayedText, isDeleting, roleIndex, typingReady]);

  const socialItems = [
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abdul-ghani-022684392/',
      title: 'LinkedIn',
      delay: '1120ms',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61579778810600',
      title: 'Facebook',
      delay: '1240ms',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/ghani.arts.4u/',
      title: 'Instagram',
      delay: '1360ms',
      icon: (
        <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/923238592835',
      title: 'WhatsApp (+92 323 8592835)',
      delay: '1480ms',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 14.08c-.24.69-1.41 1.31-1.95 1.39-.49.08-1.12.11-1.81-.11-.42-.13-.96-.31-1.65-.61-2.91-1.25-4.81-4.18-4.96-4.38-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.02.9 2.17.07.14.12.31.02.5-.1.19-.14.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.3.14.47.12.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.14.5.22.57.34.07.12.07.7-.17 1.39z" />
        </svg>
      ),
    },
  ];

  const kpis = [
    { value: '3+', line1: 'Years of', line2: 'experience', delay: '1820ms' },
    { value: '120+', line1: 'Projects', line2: 'completed', delay: '1900ms' },
    { value: '100%', line1: 'Vector precision', line2: '& scalability', delay: '1980ms' },
    { value: '100+', line1: 'Satisfied', line2: 'clients', delay: '2060ms' },
  ];

  return (
    <section
      id="home"
      className="relative w-full bg-[#050b14] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 lg:pt-8 pb-12">
        {/* Unified Flat Background Split: Left Scaled Details + Right Seamless Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch min-h-[520px] lg:min-h-[600px]">
          {/* RIGHT COLUMN (on Desktop) / TOP (on Mobile): Personal Portrait — Appears FIRST on identical flat background */}
          <div className="lg:col-span-6 lg:order-2 relative flex items-end justify-center lg:justify-end min-h-[380px] sm:min-h-[480px] lg:min-h-[600px]">
            <div
              style={{ animationDelay: '60ms' }}
              className="animate-hero-pfp relative w-full h-full flex items-end justify-center lg:justify-end overflow-hidden"
            >
              <img
                src={PERSONAL_DETAILS.avatarImagePath}
                alt="Abdul Ghani - Digital Artist & Graphic Designer"
                style={{
                  maskImage: 'linear-gradient(to top, transparent 0%, black 18%)',
                  WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 18%)',
                }}
                className="-scale-x-100 w-auto max-w-full h-[380px] sm:h-[480px] lg:h-[590px] xl:h-[630px] object-contain object-bottom select-none"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* LEFT COLUMN (on Desktop): Larger Typography & Details */}
          <div className="lg:col-span-6 lg:order-1 flex flex-col justify-between py-4 lg:py-10 lg:pr-6">
            <div className="my-auto space-y-6 max-w-2xl">
              <div className="space-y-3">
                <div
                  style={{ animationDelay: '460ms' }}
                  className="animate-hero-rise text-lg sm:text-xl font-medium tracking-wide text-slate-300"
                >
                  Hello, I&apos;m
                </div>

                <div
                  style={{ animationDelay: '580ms' }}
                  className="animate-hero-rise space-y-3"
                >
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-['Outfit'] leading-[1.05]">
                    Abdul Ghani
                  </h1>
                  <div className="w-28 h-1 bg-[#00e5ff] shadow-[0_0_12px_rgba(0,229,255,0.7)]" />
                </div>

                <div
                  style={{ animationDelay: '680ms' }}
                  className="animate-hero-rise text-sm sm:text-base font-mono text-slate-400 pt-0.5"
                >
                  {PERSONAL_DETAILS.email}
                </div>

                {/* Dynamic Typing Role Line */}
                <div
                  style={{ animationDelay: '780ms' }}
                  className="animate-hero-rise text-2xl sm:text-3xl lg:text-4xl font-bold text-white flex items-center flex-wrap gap-2 pt-2"
                >
                  <span>And I&apos;m a</span>
                  <span className="text-[#00e5ff] drop-shadow-[0_0_12px_rgba(0,229,255,0.55)]">
                    {displayedText}
                  </span>
                  <span className="animate-pulse text-[#00e5ff] font-light">|</span>
                </div>
              </div>

              {/* Larger Bio Copy */}
              <p
                style={{ animationDelay: '920ms' }}
                className="animate-hero-rise text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
              >
                {PERSONAL_DETAILS.bio}
              </p>

              {/* Location Signature flanked by cyan hairlines */}
              <div
                style={{ animationDelay: '1040ms' }}
                className="animate-hero-rise pt-3 flex items-center justify-start gap-4 text-sm text-slate-400"
              >
                <span className="w-8 h-px bg-cyan-500/60 shrink-0" />
                <div className="leading-snug">
                  <span className="text-slate-200 font-medium">Karachi, Pakistan</span>
                  <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                  <span className="text-slate-400">New labour colony SITE</span>
                </div>
                <span className="w-8 h-px bg-cyan-500/60 shrink-0" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scaled Row inside Home Section: Social Buttons (one by one) + Action Buttons */}
        <div className="mt-8 pt-7 border-t border-cyan-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Social Media Buttons Row — Appear One by One */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3.5">
            {socialItems.map((social) => (
              <span
                key={social.name}
                style={{ animationDelay: social.delay }}
                className="animate-hero-pop inline-flex"
              >
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.title}
                  className="w-12 h-12 rounded-xl border border-cyan-500/40 bg-[#070e1a] text-cyan-400 hover:text-slate-950 hover:bg-[#00e5ff] hover:border-[#00e5ff] flex items-center justify-center transition-all duration-200 shadow-sm hover:shadow-[0_0_16px_rgba(0,229,255,0.45)] hover:-translate-y-0.5"
                >
                  {social.icon}
                </a>
              </span>
            ))}
          </div>

          {/* Scaled Action Buttons in Row */}
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4">
            <span style={{ animationDelay: '1600ms' }} className="animate-hero-rise inline-flex">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold rounded-xl bg-[#00e5ff] hover:bg-[#00cce6] text-slate-950 shadow-[0_0_25px_rgba(0,229,255,0.35)] hover:shadow-[0_0_35px_rgba(0,229,255,0.55)] transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Hire Me
              </a>
            </span>

            <span style={{ animationDelay: '1700ms' }} className="animate-hero-rise inline-flex">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-semibold rounded-xl border-2 border-[#00e5ff] text-[#00e5ff] hover:bg-[#00e5ff]/15 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Me
              </a>
            </span>
          </div>
        </div>

        {/* Bottom Horizontal Metric / KPI Bar */}
        <div className="mt-8 pt-8 border-t border-cyan-500/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            {kpis.map((kpi, idx) => (
              <div
                key={kpi.line1}
                style={{ animationDelay: kpi.delay }}
                className={`animate-hero-rise flex items-center gap-3 justify-center md:justify-start ${
                  idx > 0 ? 'md:border-l md:border-slate-800/80 md:pl-6' : ''
                }`}
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-white font-mono tabular-nums">
                  {kpi.value}
                </span>
                <span className="text-xs text-slate-400 leading-tight text-left">
                  {kpi.line1}
                  <br />
                  {kpi.line2}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
