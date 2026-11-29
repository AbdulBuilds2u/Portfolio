import React, { useRef, useState } from 'react';
import { PERSONAL_DETAILS, SOCIAL_LINKS } from '../data/portfolioData';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Paperclip,
  Link2,
  Upload,
  X,
  ExternalLink
} from 'lucide-react';

type CurrencyType = 'US$' | 'PKR';

const BUDGET_PRESETS: Record<CurrencyType, string[]> = {
  'PKR': ['PKR 5,000 - 15,000', 'PKR 5,000 - 8,000', 'PKR 8,000 - 12,000', 'PKR 12,000 - 15,000'],
  'US$': ['$20 - $55', '$20 - $35', '$35 - $55', '$55 - $100']
};

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const ContactSection: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsappNumber: '',
    projectType: 'Gaming Logo & Mascot',
    customProjectType: '',
    currency: 'PKR' as CurrencyType,
    budget: 'PKR 5,000 - 15,000',
    customBudget: '',
    timeline: '1-2 weeks',
    referenceLink: '',
    message: ''
  });

  const [attachments, setAttachments] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    clientName: string;
    clientEmail: string;
    clientWhatsapp: string;
    service: string;
    estimate: string;
    timeline: string;
    referenceLink?: string;
    attachmentNames?: string[];
    whatsappUrl: string;
    formattedMessage: string;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleCurrencyChange = (nextCurrency: CurrencyType) => {
    if (nextCurrency === formData.currency) return;

    const currentPresets = BUDGET_PRESETS[formData.currency];
    const nextPresets = BUDGET_PRESETS[nextCurrency];
    const currentIndex = currentPresets.indexOf(formData.budget);

    const nextBudget =
      formData.budget === 'Custom Estimate'
        ? 'Custom Estimate'
        : currentIndex >= 0
          ? nextPresets[currentIndex]
          : nextPresets[0];

    setFormData({
      ...formData,
      currency: nextCurrency,
      budget: nextBudget
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (selectedFiles.length === 0) return;

    setAttachments((prev) => {
      const existingKeys = new Set(prev.map((file) => `${file.name}-${file.size}`));
      const newFiles = selectedFiles.filter(
        (file) => !existingKeys.has(`${file.name}-${file.size}`)
      );
      return [...prev, ...newFiles];
    });

    e.target.value = '';
  };

  const handleRemoveAttachment = (indexToRemove: number) => {
    setAttachments((prev) => prev.filter((_, idx) => idx !== indexToRemove));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const resolvedName = formData.name.trim();
    const resolvedEmail = formData.email.trim();
    const resolvedWhatsapp = formData.whatsappNumber.trim();

    const resolvedService =
      formData.projectType === 'Custom'
        ? formData.customProjectType.trim() || 'Custom Service'
        : formData.projectType;

    const resolvedEstimate =
      formData.budget === 'Custom Estimate'
        ? `${formData.currency} ${formData.customBudget.trim()}`
        : `${formData.budget} (${formData.currency})`;

    const resolvedReferenceLink = formData.referenceLink.trim();
    const resolvedMessage = formData.message.trim();

    const attachmentSummaryLines =
      attachments.length > 0
        ? attachments.map((file) => `${file.name} (${formatFileSize(file.size)})`).join(', ')
        : 'None';

    const messageSections = [
      '*NEW PROJECT BRIEF — PORTFOLIO INQUIRY*',
      '',
      '*Client Contact Details*',
      `• *Name / Brand:* ${resolvedName}`,
      `• *Client WhatsApp:* ${resolvedWhatsapp}`,
      `• *Email:* ${resolvedEmail}`,
      '',
      '*Project Specifications*',
      `• *Service Scope:* ${resolvedService}`,
      `• *Estimated Budget:* ${resolvedEstimate}`,
      `• *Target Timeline:* ${formData.timeline}`,
      '',
      '*References & Files*',
      `• *Reference Link:* ${resolvedReferenceLink || 'None provided'}`,
      `• *Attachments:* ${attachmentSummaryLines}${
        attachments.length > 0 ? ' (Please attach these files in this WhatsApp chat)' : ''
      }`,
      '',
      '*Project Vision & Details*',
      resolvedMessage,
      '',
      `_Sender WhatsApp Reference: ${resolvedWhatsapp}_`
    ];

    const formattedMessage = messageSections.join('\n');
    const ownerWhatsappDigits = PERSONAL_DETAILS.phone.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${ownerWhatsappDigits}?text=${encodeURIComponent(
      formattedMessage
    )}`;

    // Trigger external WhatsApp link synchronously from user submit gesture without window.open
    const waAnchor = document.createElement('a');
    waAnchor.href = whatsappUrl;
    waAnchor.target = '_blank';
    waAnchor.rel = 'noopener noreferrer';
    document.body.appendChild(waAnchor);
    waAnchor.click();
    document.body.removeChild(waAnchor);

    const summary = {
      clientName: resolvedName,
      clientEmail: resolvedEmail,
      clientWhatsapp: resolvedWhatsapp,
      service: resolvedService,
      estimate: resolvedEstimate,
      timeline: formData.timeline,
      referenceLink: resolvedReferenceLink || undefined,
      attachmentNames: attachments.length > 0 ? attachments.map((file) => file.name) : undefined,
      whatsappUrl,
      formattedMessage
    };

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSummary(summary);
      setSubmitted(true);
      setAttachments([]);
      setFormData({
        name: '',
        email: '',
        whatsappNumber: '',
        projectType: 'Gaming Logo & Mascot',
        customProjectType: '',
        currency: formData.currency,
        budget: BUDGET_PRESETS[formData.currency][0],
        customBudget: '',
        timeline: '1-2 weeks',
        referenceLink: '',
        message: ''
      });
    }, 450);
  };

  return (
    <section id="contact" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Classic Studio Directory & Commission Overview */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3 border-b border-slate-800/90 pb-6">
            <div className="text-xs font-mono font-semibold tracking-widest text-[#00e5ff] uppercase">
              Commission Desk
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-['Outfit'] text-balance">
              Let&apos;s Discuss Your Project
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Have a gaming logo, character illustration, VTuber concept, stream pack, or brand identity commission in mind? Share your brief or reach out directly.
            </p>
          </div>

          {/* Classic Hairline-Divided Contact Directory */}
          <div className="rounded-2xl border border-slate-800 bg-[#09111f] divide-y divide-slate-800/80">
            {/* Email */}
            <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg border border-slate-700/80 bg-[#060c17] flex items-center justify-center text-[#00e5ff] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${PERSONAL_DETAILS.email}`}
                    className="text-xs sm:text-sm font-medium text-white hover:text-[#00e5ff] transition-colors truncate block mt-0.5"
                  >
                    {PERSONAL_DETAILS.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_DETAILS.email, 'email')}
                className="p-2 rounded-lg text-slate-400 hover:text-[#00e5ff] hover:bg-slate-900/80 transition-colors shrink-0 cursor-pointer"
                title="Copy email to clipboard"
                aria-label="Copy email address"
              >
                {copiedKey === 'email' ? (
                  <Check className="w-4 h-4 text-[#00e5ff]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Phone & WhatsApp */}
            <div className="p-4 sm:p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg border border-slate-700/80 bg-[#060c17] flex items-center justify-center text-[#00e5ff] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                    Phone &amp; WhatsApp
                  </div>
                  <a
                    href={`tel:${PERSONAL_DETAILS.phone.replace(/\s+/g, '')}`}
                    className="text-xs sm:text-sm font-medium font-mono tabular-nums text-white hover:text-[#00e5ff] transition-colors block mt-0.5"
                  >
                    {PERSONAL_DETAILS.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PERSONAL_DETAILS.phone, 'phone')}
                className="p-2 rounded-lg text-slate-400 hover:text-[#00e5ff] hover:bg-slate-900/80 transition-colors shrink-0 cursor-pointer"
                title="Copy phone number to clipboard"
                aria-label="Copy phone number"
              >
                {copiedKey === 'phone' ? (
                  <Check className="w-4 h-4 text-[#00e5ff]" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Location */}
            <div className="p-4 sm:p-5 flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg border border-slate-700/80 bg-[#060c17] flex items-center justify-center text-[#00e5ff] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  Studio Location
                </div>
                <div className="text-xs sm:text-sm font-medium text-white mt-0.5">
                  {PERSONAL_DETAILS.location}
                </div>
              </div>
            </div>
          </div>

          {/* Classic 3-Step Commission Process */}
          <div className="rounded-2xl border border-slate-800 bg-[#09111f] p-5 space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
              How Commissions Work
            </div>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-3">
                <span className="font-mono text-[#00e5ff] font-semibold tabular-nums">01.</span>
                <span>Submit your project brief and references directly to WhatsApp.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[#00e5ff] font-semibold tabular-nums">02.</span>
                <span>Receive scope confirmation, schedule, and quote within 24 hours.</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[#00e5ff] font-semibold tabular-nums">03.</span>
                <span>Review work-in-progress drafts before final high-res vector export.</span>
              </div>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
              Connect Online
            </div>
            <div className="flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg border border-slate-800 bg-[#09111f] text-xs font-medium text-slate-300 hover:border-[#00e5ff]/60 hover:text-[#00e5ff] transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Classic Architectural Project Brief Sheet */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-slate-800 border-t-2 border-t-[#00e5ff]/70 bg-[#09111f] p-6 sm:p-9 shadow-2xl space-y-7">
            {/* Classic Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-800 pb-5">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-[#00e5ff] mb-1">
                  Client Project Brief
                </div>
                <h3 className="text-2xl font-bold text-white font-['Outfit'] tracking-tight">
                  Send a Project Brief
                </h3>
              </div>
              <div className="text-xs text-slate-400 sm:text-right">
                Direct WhatsApp dispatch <span aria-hidden="true">·</span> Reply under 24 hrs
              </div>
            </div>

            {submitted ? (
              <div className="py-4 space-y-6 animate-testimonial-fade">
                <div className="flex items-start gap-4 border-b border-slate-800 pb-5">
                  <div className="w-11 h-11 rounded-xl border border-cyan-500/40 bg-cyan-950/40 text-[#00e5ff] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold text-white font-['Outfit']">
                      Project Brief Ready on WhatsApp
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Your formatted brief has been directed to Abdul Ghani&apos;s WhatsApp ({PERSONAL_DETAILS.phone}) with your WhatsApp number attached as your contact reference.
                    </p>
                  </div>
                </div>

                {submittedSummary && (
                  <div className="rounded-xl border border-slate-800 bg-[#060c17] divide-y divide-slate-800/80 text-xs">
                    <div className="px-4 py-3 flex items-center justify-between gap-4">
                      <span className="text-slate-400">Client / Brand</span>
                      <span className="font-semibold text-white text-right">
                        {submittedSummary.clientName}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between gap-4">
                      <span className="text-slate-400">Client WhatsApp</span>
                      <span className="font-semibold font-mono text-[#00e5ff] text-right">
                        {submittedSummary.clientWhatsapp}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between gap-4">
                      <span className="text-slate-400">Service Scope</span>
                      <span className="font-semibold text-white text-right">
                        {submittedSummary.service}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between gap-4">
                      <span className="text-slate-400">Estimated Budget</span>
                      <span className="font-semibold font-mono tabular-nums text-[#00e5ff] text-right">
                        {submittedSummary.estimate}
                      </span>
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between gap-4">
                      <span className="text-slate-400">Target Timeline</span>
                      <span className="font-semibold text-slate-200 text-right">
                        {submittedSummary.timeline}
                      </span>
                    </div>
                    {submittedSummary.referenceLink && (
                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <span className="text-slate-400 shrink-0">Reference Link</span>
                        <span className="font-medium text-cyan-300 truncate text-right">
                          {submittedSummary.referenceLink}
                        </span>
                      </div>
                    )}
                    {submittedSummary.attachmentNames && submittedSummary.attachmentNames.length > 0 && (
                      <div className="px-4 py-3 flex items-center justify-between gap-4">
                        <span className="text-slate-400 shrink-0">Attachments</span>
                        <span className="font-medium text-slate-200 truncate text-right">
                          {submittedSummary.attachmentNames.length === 1
                            ? submittedSummary.attachmentNames[0]
                            : `${submittedSummary.attachmentNames.length} files selected`}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {submittedSummary && (
                    <>
                      <a
                        href={submittedSummary.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#00e5ff] text-slate-950 hover:bg-[#00cce6] transition-colors inline-flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Open in WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(submittedSummary.formattedMessage, 'whatsappBrief')
                        }
                        className="px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-700 bg-[#060c17] text-slate-200 hover:border-[#00e5ff] hover:text-[#00e5ff] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {copiedKey === 'whatsappBrief' ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#00e5ff]" />
                            <span>Copied Brief</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Brief Text</span>
                          </>
                        )}
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 text-xs font-medium rounded-lg border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 transition-colors cursor-pointer"
                  >
                    Send Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Stage 01: Client Contact */}
                <div className="space-y-4">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                    01. Client Contact
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 block">
                        Your Name / Brand <span className="text-[#00e5ff]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Liam Vance"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-700/80 bg-[#060c17] text-white text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff]/50 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 block">
                        Email Address <span className="text-[#00e5ff]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="liam@team.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-700/80 bg-[#060c17] text-white text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff]/50 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 block">
                        Your WhatsApp Number <span className="text-[#00e5ff]">*</span>
                      </label>
                      <input
                        type="tel"
                        inputMode="tel"
                        required
                        value={formData.whatsappNumber}
                        onChange={(e) =>
                          setFormData({ ...formData, whatsappNumber: e.target.value })
                        }
                        placeholder="e.g. +92 300 1234567"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-700/80 bg-[#060c17] text-white text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff]/50 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Stage 02: Scope, Budget & Schedule */}
                <div className="space-y-4 border-t border-slate-800/80 pt-6">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                    02. Scope, Budget &amp; Schedule
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 block">
                        Service Scope
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) =>
                          setFormData({ ...formData, projectType: e.target.value })
                        }
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-700/80 bg-[#060c17] text-white text-xs sm:text-sm focus:outline-none focus:border-[#00e5ff] transition-colors"
                      >
                        <option value="Gaming Logo & Mascot">Gaming Logo &amp; Mascot</option>
                        <option value="Stream Overlays Pack">Stream Overlays Pack</option>
                        <option value="2D Character Illustration">2D Character Illustration</option>
                        <option value="Minimalist Brand Identity">Minimalist Brand Identity</option>
                        <option value="Social Media Graphics">Social Media Graphics</option>
                        <option value="Full Creative Retainer">Full Creative Retainer</option>
                        <option value="Custom">Custom</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-xs font-medium text-slate-300">
                          Estimated Budget
                        </label>
                        <div
                          className="inline-flex rounded-md border border-slate-700/80 bg-[#060c17] p-0.5"
                          role="group"
                          aria-label="Currency method"
                        >
                          {(['US$', 'PKR'] as CurrencyType[]).map((curr) => (
                            <button
                              key={curr}
                              type="button"
                              onClick={() => handleCurrencyChange(curr)}
                              className={`px-2 py-0.5 text-[10px] font-mono font-bold rounded transition-colors cursor-pointer ${
                                formData.currency === curr
                                  ? 'bg-[#00e5ff] text-slate-950'
                                  : 'text-slate-400 hover:text-white'
                              }`}
                            >
                              {curr}
                            </button>
                          ))}
                        </div>
                      </div>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-700/80 bg-[#060c17] text-white text-xs sm:text-sm focus:outline-none focus:border-[#00e5ff] transition-colors"
                      >
                        {BUDGET_PRESETS[formData.currency].map((tier) => (
                          <option key={tier} value={tier}>
                            {tier}
                          </option>
                        ))}
                        <option value="Custom Estimate">Custom Estimate</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 block">
                        Target Timeline
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-lg border border-slate-700/80 bg-[#060c17] text-white text-xs sm:text-sm focus:outline-none focus:border-[#00e5ff] transition-colors"
                      >
                        <option value="Urgent (1-3 days)">Urgent (1-3 days)</option>
                        <option value="1-2 weeks">1-2 weeks</option>
                        <option value="2-4 weeks">2-4 weeks</option>
                        <option value="Flexible">Flexible</option>
                      </select>
                    </div>
                  </div>

                  {(formData.projectType === 'Custom' || formData.budget === 'Custom Estimate') && (
                    <div
                      className={`grid grid-cols-1 gap-4 pt-1 animate-testimonial-fade ${
                        formData.projectType === 'Custom' && formData.budget === 'Custom Estimate'
                          ? 'sm:grid-cols-2'
                          : ''
                      }`}
                    >
                      {formData.projectType === 'Custom' && (
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-slate-300 block">
                            Custom Service Scope <span className="text-[#00e5ff]">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={formData.customProjectType}
                            onChange={(e) =>
                              setFormData({ ...formData, customProjectType: e.target.value })
                            }
                            placeholder="Type or paste your custom service (e.g. VTuber Model + Banner)..."
                            className="w-full px-3.5 py-2.5 rounded-lg border border-cyan-500/45 bg-[#060c17] text-white text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff]/50"
                          />
                        </div>
                      )}

                      {formData.budget === 'Custom Estimate' && (
                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-slate-300 block">
                            Custom Estimate ({formData.currency}){' '}
                            <span className="text-[#00e5ff]">*</span>
                          </label>
                          <div className="flex items-center rounded-lg border border-cyan-500/45 bg-[#060c17] focus-within:border-[#00e5ff] focus-within:ring-1 focus-within:ring-[#00e5ff]/50 overflow-hidden">
                            <span className="px-3 py-2.5 bg-slate-900 border-r border-slate-700/80 text-xs font-mono font-bold text-[#00e5ff] shrink-0">
                              {formData.currency}
                            </span>
                            <input
                              type="text"
                              required
                              value={formData.customBudget}
                              onChange={(e) =>
                                setFormData({ ...formData, customBudget: e.target.value })
                              }
                              placeholder={
                                formData.currency === 'US$'
                                  ? 'e.g. 45 or 30 - 60'
                                  : 'e.g. 7,500 or 10,000 - 14,000'
                              }
                              className="w-full px-3.5 py-2.5 bg-transparent text-white text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Stage 03: References & Project Vision */}
                <div className="space-y-4 border-t border-slate-800/80 pt-6">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                    03. References &amp; Project Vision
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                        <Link2 className="w-3.5 h-3.5 text-[#00e5ff]" />
                        <span>Reference Link</span>
                        <span className="text-[11px] text-slate-500">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        inputMode="url"
                        value={formData.referenceLink}
                        onChange={(e) =>
                          setFormData({ ...formData, referenceLink: e.target.value })
                        }
                        placeholder="Paste Drive, Behance, ArtStation, or image URL..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-700/80 bg-[#060c17] text-white text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff]/50 transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-medium text-slate-300 flex items-center gap-1.5">
                        <Paperclip className="w-3.5 h-3.5 text-[#00e5ff]" />
                        <span>Attachment</span>
                        <span className="text-[11px] text-slate-500">(Optional)</span>
                      </label>
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept="image/*,.pdf,.psd,.ai,.zip"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-dashed border-slate-700 hover:border-[#00e5ff] bg-[#060c17] text-slate-300 hover:text-white text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer"
                      >
                        <span className="truncate text-slate-400">
                          {attachments.length > 0
                            ? `${attachments.length} file${attachments.length > 1 ? 's' : ''} attached — add more`
                            : 'Upload reference images or brief files...'}
                        </span>
                        <Upload className="w-4 h-4 text-[#00e5ff] shrink-0" />
                      </button>
                    </div>
                  </div>

                  {attachments.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {attachments.map((file, idx) => (
                        <div
                          key={`${file.name}-${file.size}`}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-700/80 bg-[#060c17] text-xs text-slate-200 max-w-full"
                        >
                          <Paperclip className="w-3 h-3 text-[#00e5ff] shrink-0" />
                          <span className="truncate max-w-[180px] sm:max-w-[240px]">
                            {file.name}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 shrink-0">
                            ({formatFileSize(file.size)})
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveAttachment(idx)}
                            className="text-slate-400 hover:text-red-400 transition-colors cursor-pointer shrink-0"
                            aria-label={`Remove ${file.name}`}
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-slate-300 block">
                      Project Vision &amp; Details <span className="text-[#00e5ff]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your concept, reference styles, and required deliverables..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-700/80 bg-[#060c17] text-white text-xs sm:text-sm placeholder:text-slate-500 focus:outline-none focus:border-[#00e5ff] focus:ring-1 focus:ring-[#00e5ff]/50 resize-none transition-colors"
                    />
                  </div>
                </div>

                {/* Classic Form Footer */}
                <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[11px] text-slate-400 font-mono">
                    Sends directly to WhatsApp {PERSONAL_DETAILS.phone}
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="sm:w-auto w-full py-3 px-7 rounded-lg bg-[#00e5ff] hover:bg-[#00cce6] disabled:opacity-50 text-slate-950 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
                  >
                    {isSubmitting ? (
                      <span>Preparing Brief...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Project Brief</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
