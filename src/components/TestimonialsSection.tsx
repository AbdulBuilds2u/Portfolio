import React, { useEffect, useRef, useState } from 'react';
import { TESTIMONIALS, Testimonial } from '../data/portfolioData';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquarePlus,
  Pause,
  Play,
  Quote,
  Send,
  Star,
  X
} from 'lucide-react';

const STORAGE_KEY = 'ghani_client_testimonials';

const SERVICE_OPTIONS = [
  'Gaming & Mascot',
  'Characters & Art',
  'VTuber Character',
  'Robotic Characters',
  'Conceptual Banners',
  'Emotes & Overlay',
  'Custom Project'
];

const getInitials = (name: string): string => {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'CL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

export const TestimonialsSection: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    if (typeof window === 'undefined') return TESTIMONIALS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fall back to empty testimonials list if storage cannot be read
    }
    return TESTIMONIALS;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedbackNotice, setFeedbackNotice] = useState<string | null>(null);

  const [feedbackForm, setFeedbackForm] = useState({
    clientName: '',
    role: '',
    organization: '',
    projectCategory: 'Gaming & Mascot',
    rating: 5,
    quote: ''
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const [isSectionVisible, setIsSectionVisible] = useState<boolean>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (isSectionVisible) return;
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setIsSectionVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsSectionVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [isSectionVisible]);

  useEffect(() => {
    if (testimonials.length <= 1 || !isAutoPlaying || isHovered || showFeedbackForm) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);

    return () => clearInterval(timer);
  }, [testimonials.length, isAutoPlaying, isHovered, showFeedbackForm, activeIndex]);

  const handlePrev = () => {
    if (testimonials.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    if (testimonials.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (testimonials.length <= 1 || showFeedbackForm) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = feedbackForm.clientName.trim();
    const trimmedQuote = feedbackForm.quote.trim();
    if (!trimmedName || !trimmedQuote) return;

    const currentDate = new Date().toLocaleDateString('en-US', {
      month: 'long',
      year: 'numeric'
    });

    const newTestimonial: Testimonial = {
      id: `testimonial-${Date.now()}`,
      clientName: trimmedName,
      initials: getInitials(trimmedName),
      role: feedbackForm.role.trim() || undefined,
      organization: feedbackForm.organization.trim() || undefined,
      projectCategory: feedbackForm.projectCategory,
      rating: feedbackForm.rating,
      quote: trimmedQuote,
      date: currentDate
    };

    const updated = [newTestimonial, ...testimonials];
    setTestimonials(updated);
    setActiveIndex(0);
    setShowFeedbackForm(false);
    setFeedbackNotice('Thank you! Your feedback has been added to Client Testimonials.');
    setTimeout(() => setFeedbackNotice(null), 5000);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    setFeedbackForm({
      clientName: '',
      role: '',
      organization: '',
      projectCategory: 'Gaming & Mascot',
      rating: 5,
      quote: ''
    });
  };

  const safeIndex = testimonials.length > 0 ? activeIndex % testimonials.length : 0;
  const activeTestimonial = testimonials[safeIndex];
  const formattedCounter = `${String(safeIndex + 1).padStart(2, '0')} / ${String(testimonials.length).padStart(2, '0')}`;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-label="Client Testimonials"
      onKeyDown={handleKeyDown}
      className={`py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-[opacity,transform] duration-700 ${
        isSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      }`}
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-mono font-semibold tracking-wider text-[#00e5ff] uppercase">
            Client Feedback
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-['Outfit'] text-balance">
            Client Testimonials
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Real feedback from clients who have worked with Abdul Ghani on character illustrations, gaming mascots, stream packs, and branding.
          </p>
        </div>

        {/* Actions & Carousel Controls */}
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {testimonials.length > 1 && (
            <>
              <span className="text-xs font-mono tabular-nums text-slate-400 mr-1">
                {formattedCounter}
              </span>

              <button
                type="button"
                onClick={() => setIsAutoPlaying((prev) => !prev)}
                aria-label={isAutoPlaying ? 'Pause testimonial rotation' : 'Play testimonial rotation'}
                title={isAutoPlaying ? 'Pause auto-play' : 'Resume auto-play'}
                className="w-10 h-10 rounded-xl border border-cyan-500/30 bg-[#0c1524] text-slate-300 hover:text-[#00e5ff] hover:border-[#00e5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] flex items-center justify-center transition-colors cursor-pointer"
              >
                {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-xl border border-cyan-500/30 bg-[#0c1524] text-slate-300 hover:text-[#00e5ff] hover:border-[#00e5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-xl border border-cyan-500/30 bg-[#0c1524] text-slate-300 hover:text-[#00e5ff] hover:border-[#00e5ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setShowFeedbackForm((prev) => !prev)}
            className="h-10 px-4 rounded-xl bg-[#00e5ff] hover:bg-[#00cce6] text-slate-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
          >
            {showFeedbackForm ? (
              <>
                <X className="w-4 h-4" />
                <span>Close Form</span>
              </>
            ) : (
              <>
                <MessageSquarePlus className="w-4 h-4" />
                <span>Leave Feedback</span>
              </>
            )}
          </button>
        </div>
      </div>

      {feedbackNotice && (
        <div
          role="status"
          className="mb-6 px-4 py-3 rounded-2xl border border-cyan-500/40 bg-cyan-950/40 text-xs sm:text-sm text-[#00e5ff] font-medium animate-testimonial-fade"
        >
          {feedbackNotice}
        </div>
      )}

      {/* Client Feedback Submission Panel */}
      {showFeedbackForm && (
        <div className="mb-8 rounded-3xl border border-cyan-500/35 bg-[#0c1524] p-6 sm:p-8 shadow-[0_0_40px_rgba(0,229,255,0.1)] animate-testimonial-fade">
          <div className="flex items-start justify-between gap-4 border-b border-cyan-500/20 pb-4 mb-6">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
                Share Your Project Experience
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Worked together on a commission? Submit your review to display it in the testimonials showcase.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowFeedbackForm(false)}
              aria-label="Close feedback form"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <form onSubmit={handleFeedbackSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Your Name <span className="text-[#00e5ff]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={feedbackForm.clientName}
                  onChange={(e) =>
                    setFeedbackForm({ ...feedbackForm, clientName: e.target.value })
                  }
                  placeholder="e.g. Alex Mercer"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cyan-500/30 bg-[#070e1a] text-white text-xs sm:text-sm focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Role / Title <span className="text-[11px] text-slate-500">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={feedbackForm.role}
                  onChange={(e) => setFeedbackForm({ ...feedbackForm, role: e.target.value })}
                  placeholder="e.g. Streamer, Brand Owner"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cyan-500/30 bg-[#070e1a] text-white text-xs sm:text-sm focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Team / Channel <span className="text-[11px] text-slate-500">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={feedbackForm.organization}
                  onChange={(e) =>
                    setFeedbackForm({ ...feedbackForm, organization: e.target.value })
                  }
                  placeholder="e.g. Apex Gaming"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-cyan-500/30 bg-[#070e1a] text-white text-xs sm:text-sm focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Service Completed
                </label>
                <select
                  value={feedbackForm.projectCategory}
                  onChange={(e) =>
                    setFeedbackForm({ ...feedbackForm, projectCategory: e.target.value })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-cyan-500/30 bg-[#070e1a] text-white text-xs sm:text-sm focus:outline-none focus:border-[#00e5ff]"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300">
                  Rating ({feedbackForm.rating}.0 / 5.0)
                </label>
                <div className="flex items-center gap-1.5 h-[42px] px-3 rounded-xl border border-cyan-500/30 bg-[#070e1a]">
                  {[1, 2, 3, 4, 5].map((starValue) => {
                    const active = starValue <= feedbackForm.rating;
                    return (
                      <button
                        key={starValue}
                        type="button"
                        onClick={() =>
                          setFeedbackForm({ ...feedbackForm, rating: starValue })
                        }
                        aria-label={`Rate ${starValue} out of 5 stars`}
                        className="p-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] rounded"
                      >
                        <Star
                          className={`w-5 h-5 transition-colors ${
                            active
                              ? 'text-[#00e5ff] fill-[#00e5ff]'
                              : 'text-slate-600 hover:text-slate-400'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Your Feedback <span className="text-[#00e5ff]">*</span>
              </label>
              <textarea
                required
                rows={3}
                value={feedbackForm.quote}
                onChange={(e) => setFeedbackForm({ ...feedbackForm, quote: e.target.value })}
                placeholder="Share your experience working with Abdul Ghani, design quality, communication, and final results..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-cyan-500/30 bg-[#070e1a] text-white text-xs sm:text-sm focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff] resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowFeedbackForm(false)}
                className="px-4 py-2.5 rounded-xl border border-cyan-500/25 text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:border-cyan-400/50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#00e5ff] hover:bg-[#00cce6] text-slate-950 font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Feedback</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Empty State vs Active Carousel */}
      {testimonials.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-cyan-500/30 bg-[#0c1524]/70 px-6 py-14 sm:py-16 text-center space-y-4 animate-testimonial-fade">
          <div className="w-12 h-12 rounded-2xl bg-cyan-950/60 border border-cyan-500/35 flex items-center justify-center text-[#00e5ff] mx-auto">
            <Quote className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit']">
              Awaiting Client Feedback
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              No client testimonials have been published yet. Verified reviews will appear here as clients share their feedback.
            </p>
          </div>
          {!showFeedbackForm && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowFeedbackForm(true)}
                className="px-5 py-2.5 rounded-xl border border-cyan-500/40 bg-[#070e1a] hover:border-[#00e5ff] text-[#00e5ff] hover:text-white font-semibold text-xs sm:text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquarePlus className="w-4 h-4" />
                <span>Be the First to Leave Feedback</span>
              </button>
            </div>
          )}
        </div>
      ) : (
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="rounded-3xl border border-cyan-500/25 bg-[#0c1524] p-6 sm:p-10 shadow-[0_0_40px_rgba(0,229,255,0.08)] space-y-8"
        >
          {/* Active Slide with Keyed Subtle Fade-In */}
          <div
            key={activeTestimonial.id}
            role="region"
            aria-live="polite"
            className="animate-testimonial-fade grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Quote Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-xs text-slate-400">
                  <span className="font-semibold text-[#00e5ff]">
                    {activeTestimonial.projectCategory}
                  </span>
                  {activeTestimonial.turnaround && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{activeTestimonial.turnaround}</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>{activeTestimonial.date}</span>
                </div>

                {/* Accessible Star Rating */}
                <div
                  className="flex items-center gap-1"
                  aria-label={`${activeTestimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 text-[#00e5ff] fill-[#00e5ff]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1.5 text-xs font-mono tabular-nums text-slate-300">
                    {activeTestimonial.rating}.0 / 5.0
                  </span>
                </div>
              </div>

              <blockquote className="relative space-y-4">
                <Quote className="w-8 h-8 text-cyan-500/35" aria-hidden="true" />
                <p className="text-lg sm:text-xl lg:text-2xl font-medium text-white leading-relaxed font-['Outfit'] tracking-tight">
                  “{activeTestimonial.quote}”
                </p>
              </blockquote>

              {activeTestimonial.outcome && (
                <div className="pt-2 text-xs sm:text-sm text-slate-300">
                  <span className="text-slate-400">Outcome: </span>
                  <span className="font-semibold text-[#00e5ff]">
                    {activeTestimonial.outcome}
                  </span>
                </div>
              )}
            </div>

            {/* Client Attribution Column */}
            <div className="lg:col-span-4 lg:border-l lg:border-cyan-500/15 lg:pl-8 flex flex-col justify-between space-y-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-cyan-500/15">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="w-14 h-14 rounded-2xl bg-cyan-950/70 border border-cyan-500/40 flex items-center justify-center text-lg font-extrabold text-[#00e5ff] font-['Outfit'] shrink-0"
                >
                  {activeTestimonial.initials}
                </div>

                <div className="min-w-0">
                  <div className="text-base sm:text-lg font-bold text-white font-['Outfit'] truncate">
                    {activeTestimonial.clientName}
                  </div>
                  {activeTestimonial.role && (
                    <div className="text-xs text-slate-300 truncate">
                      {activeTestimonial.role}
                    </div>
                  )}
                  {activeTestimonial.organization && (
                    <div className="text-xs font-medium text-[#00e5ff] truncate mt-0.5">
                      {activeTestimonial.organization}
                    </div>
                  )}
                </div>
              </div>

              {/* Quick-Jump Client List when multiple reviews exist */}
              {testimonials.length > 1 && (
                <div className="space-y-1.5 pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Client Reviews
                  </div>
                  <div className="space-y-1">
                    {testimonials.map((item, idx) => {
                      const isCurrent = idx === safeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] ${
                            isCurrent
                              ? 'bg-cyan-950/60 text-white font-semibold border border-cyan-500/40'
                              : 'text-slate-400 hover:text-white hover:bg-slate-900/60 border border-transparent'
                          }`}
                        >
                          <span className="truncate">{item.clientName}</span>
                          <span
                            className={`text-[11px] font-mono shrink-0 ${
                              isCurrent ? 'text-[#00e5ff]' : 'text-slate-500'
                            }`}
                          >
                            {item.projectCategory}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Progress Indicator Strip */}
          <div className="pt-4 border-t border-cyan-500/15 flex items-center justify-between gap-4">
            {testimonials.length > 1 ? (
              <div
                className="flex items-center gap-2 flex-1"
                role="tablist"
                aria-label="Select testimonial slide"
              >
                {testimonials.map((item, idx) => {
                  const isCurrent = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`View testimonial from ${item.clientName}`}
                      onClick={() => setActiveIndex(idx)}
                      className="py-2 flex-1 max-w-[64px] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] rounded"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          isCurrent
                            ? 'bg-[#00e5ff] shadow-[0_0_10px_rgba(0,229,255,0.6)]'
                            : 'bg-slate-800 group-hover:bg-slate-600'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="text-xs text-slate-400">
                1 verified client review
              </span>
            )}

            <a
              href="#contact"
              className="text-xs font-semibold text-[#00e5ff] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Start Your Project →
            </a>
          </div>
        </div>
      )}
    </section>
  );
};
