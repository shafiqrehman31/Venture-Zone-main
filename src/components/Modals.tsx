import React, { useEffect, useState } from 'react';
import { CheckCircle2, Download, FileText, X } from 'lucide-react';
import {
  ALL_CONSULTATION_TOPICS,
  CONTACT_INFO,
  ConsultationTopic,
  GuideArticle,
  TIME_SLOTS,
} from '../data/siteData';
import { submitLeadAndRedirect } from '../utils/formHandler';

export type ActiveModal =
  | { type: 'none' }
  | { type: 'booking'; topic: ConsultationTopic }
  | { type: 'guide' }
  | { type: 'tax-quiz' }
  | { type: 'bank-review' }
  | { type: 'article'; article: GuideArticle };

interface ModalsProps {
  modal: ActiveModal;
  onClose: () => void;
  onOpenBooking: (topic: ConsultationTopic) => void;
}

const ALL_TOPICS = ALL_CONSULTATION_TOPICS;

function triggerGuideDownload() {
  const htmlContent = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Venture Zone — Free Zone vs Mainland in the UAE Guide</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1A1F2C; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.65; }
  h1 { color: #ff0031; font-size: 28px; margin-bottom: 8px; }
  h2 { color: #1A1F2C; font-size: 18px; margin-top: 28px; border-bottom: 2px solid #00b294; padding-bottom: 6px; }
  table { width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px; }
  th, td { border: 1px solid #cbd5e1; padding: 10px 12px; text-align: left; }
  th { background: #1A1F2C; color: #ffffff; }
  .meta { font-size: 13px; color: #4B5563; margin-bottom: 24px; }
  .note { background: #f8fafc; border: 1px solid #e2e8f0; padding: 14px 16px; border-radius: 8px; font-size: 13px; margin-top: 24px; }
</style>
</head>
<body>
  <h1>Free Zone vs Mainland in the UAE</h1>
  <p class="meta">Prepared by ${CONTACT_INFO.legalEntity} (${CONTACT_INFO.licenseNo}) · ${CONTACT_INFO.location} · ${CONTACT_INFO.email}</p>
  <p>This plain-language summary compares ownership, market access, workspace options, and corporate tax considerations for Dubai Mainland and UAE Free Zone structures.</p>
  <h2>Comparison Summary</h2>
  <table>
    <thead><tr><th>Criteria</th><th>Dubai Mainland</th><th>Free Zone</th></tr></thead>
    <tbody>
      <tr><td>Foreign ownership</td><td>100% for most commercial and service activities</td><td>100% for all activities</td></tr>
      <tr><td>UAE local market access</td><td>Unrestricted, including government tenders</td><td>Mainly B2B and international; local sales usually through a distributor</td></tr>
      <tr><td>Office requirements</td><td>Physical office or flexible workspace options</td><td>Flexi-desk options available</td></tr>
      <tr><td>Corporate tax</td><td>0% up to AED 375,000 profit; 9% above</td><td>0% on qualifying income; 9% on non-qualifying</td></tr>
    </tbody>
  </table>
  <p class="meta">Corporate tax rates and thresholds are subject to UAE Federal Tax Authority guidelines.</p>
  <h2>Four Questions to Answer Before Deciding</h2>
  <ol>
    <li>Will most of your customers be inside the UAE or abroad?</li>
    <li>Do you need a physical office, studio, or storefront?</li>
    <li>Which business activities best match your actual revenue model?</li>
    <li>How many team members do you plan to hire over the next two years?</li>
  </ol>
  <div class="note">
    <strong>Need tailored advice?</strong> Book a free 30-minute consultation: ${CONTACT_INFO.phoneDisplay} · ${CONTACT_INFO.email}.<br /><br />
    ${CONTACT_INFO.disclaimer}
  </div>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Venture-Zone-Free-Zone-vs-Mainland-Guide.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const Modals: React.FC<ModalsProps> = ({ modal, onClose, onOpenBooking }) => {
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [topic, setTopic] = useState<ConsultationTopic>('Other');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [bookingDone, setBookingDone] = useState(false);
  const [guideDone, setGuideDone] = useState(false);
  const [bankDone, setBankDone] = useState(false);

  const [quizState, setQuizState] = useState({
    q1: 'mainland',
    q2: 'under',
    q3: 'international',
    q4: 'yes',
    q5: 'unsure',
  });
  const [quizSummary, setQuizSummary] = useState<string | null>(null);

  useEffect(() => {
    setIsSubmitting(false);
    if (modal.type === 'booking') {
      setTopic(modal.topic);
      setSelectedSlot(TIME_SLOTS[0]);
      setBookingDone(false);
    } else if (modal.type === 'guide') {
      setGuideDone(false);
    } else if (modal.type === 'bank-review') {
      setBankDone(false);
    } else if (modal.type === 'tax-quiz') {
      setQuizSummary(null);
    }
  }, [modal]);

  useEffect(() => {
    if (modal.type === 'none') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [modal.type, onClose]);

  if (modal.type === 'none') return null;

  const handleQuizSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    const parts: string[] = [];
    if (quizState.q1 === 'freezone') {
      parts.push(
        'As a Free Zone business, your corporate tax treatment depends on whether your revenue meets qualifying income conditions under UAE guidelines.'
      );
    } else if (quizState.q1 === 'planning') {
      parts.push(
        'Since you are still planning your structure, mapping your customer geography and profit outlook now lets you align Free Zone or Mainland choices with tax readiness.'
      );
    } else {
      parts.push(
        quizState.q2 === 'over'
          ? 'With expected profits above AED 375,000, profits above the threshold are generally subject to 9% corporate tax.'
          : 'With expected profits below AED 375,000, businesses generally fall under the 0% band while still maintaining proper financial records.'
      );
    }

    if (quizState.q3 === 'local' && quizState.q1 === 'freezone') {
      parts.push(
        'Serving UAE mainland customers directly may affect how income is classified, so reviewing contract flow is recommended.'
      );
    }

    if (quizState.q4 === 'no') {
      parts.push(
        'Setting up disciplined monthly bookkeeping early will keep you organized for upcoming review deadlines.'
      );
    }

    if (quizState.q5 === 'yes') {
      parts.push(
        'Because your expected turnover approaches statutory VAT thresholds, planning invoicing and pricing impact in advance is strongly advisable.'
      );
    }

    parts.push(
      'Corporate tax rates and thresholds are subject to UAE Federal Tax Authority guidelines. Book a free consultation to review your exact profile with an advisor.'
    );

    const summaryText = parts.join(' ');
    setQuizSummary(summaryText);

    await submitLeadAndRedirect({
      name: '',
      email: '',
      whatsapp: '',
      topic: 'Tax advisory',
      message: `Corporate Tax Readiness Check — Base: ${quizState.q1}, Profit: ${quizState.q2}, Customers: ${quizState.q3}, Bookkeeping: ${quizState.q4}, VAT: ${quizState.q5}. Summary: ${summaryText}`,
      source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="modal-pop bg-white rounded-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 relative"
        style={{
          maxWidth: modal.type === 'article' ? '44rem' : modal.type === 'booking' || modal.type === 'tax-quiz' ? '34rem' : '28rem',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            modal.type === 'article'
              ? 'bg-white/90 text-ink hover:bg-white shadow-sm'
              : 'text-slate-400 hover:text-ink hover:bg-slate-100'
          }`}
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 1. Booking Modal */}
        {modal.type === 'booking' && (
          <div className="p-6 sm:p-8">
            <div className="mb-5 pr-8">
              <p className="text-xs font-bold text-brand tracking-wide mb-1">Free 30-Minute Session (GST)</p>
              <h3 className="font-display text-2xl font-extrabold text-ink">Book a Free Consultation</h3>
            </div>

            {!bookingDone ? (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (isSubmitting) return;
                  setIsSubmitting(true);
                  const fd = new FormData(e.currentTarget);
                  const userMsg = String(fd.get('message') ?? '').trim();
                  setBookingDone(true);
                  await submitLeadAndRedirect({
                    name: String(fd.get('name') ?? '').trim(),
                    email: String(fd.get('email') ?? '').trim(),
                    whatsapp: String(fd.get('whatsapp') ?? '').trim(),
                    topic,
                    message: userMsg
                      ? `Preferred slot: ${selectedSlot}. ${userMsg}`
                      : `Preferred slot: ${selectedSlot}`,
                    source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
                  });
                }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-2">
                    Pick a Preferred Time Slot (GST)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                          selectedSlot === slot
                            ? 'bg-brand text-white border-brand'
                            : 'border-slate-300 text-slate-700 hover:border-brand/60'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Full Name *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email Address *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  placeholder="WhatsApp Number (e.g. +971 52 732 9994) *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <select
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value as ConsultationTopic)}
                  aria-label="Consultation Topic"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                >
                  {ALL_TOPICS.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <textarea
                  name="message"
                  rows={2}
                  placeholder="Optional message about your business goals..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-70 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Submitting...' : 'Confirm Free Consultation'}
                </button>
              </form>
            ) : (
              <div className="text-center py-6 space-y-3">
                <div className="w-14 h-14 rounded-full bg-teal-soft text-teal flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-display text-xl font-bold text-ink">Consultation Requested</h4>
                <p className="text-ink-muted text-sm leading-relaxed">
                  Thank you. We received your request for <strong>{topic}</strong> ({selectedSlot}). A Venture Zone advisor will confirm via email and WhatsApp within one business day.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-ink hover:bg-ink/90 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        )}

        {/* 2. Free Guide Download Modal */}
        {modal.type === 'guide' && (
          <div className="p-6 sm:p-8">
            <div className="pr-8 mb-4">
              <p className="text-xs font-bold text-brand tracking-wide mb-1">Free Comparison Guide</p>
              <h3 className="font-display text-xl font-extrabold text-ink mb-1.5">Download the Free Guide</h3>
              <p className="text-ink-muted text-sm">
                Get our plain-language Free Zone vs Mainland in the UAE guide directly.
              </p>
            </div>

            {!guideDone ? (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (isSubmitting) return;
                  setIsSubmitting(true);
                  const fd = new FormData(e.currentTarget);
                  setGuideDone(true);
                  triggerGuideDownload();
                  await submitLeadAndRedirect({
                    name: String(fd.get('name') ?? '').trim(),
                    email: String(fd.get('email') ?? '').trim(),
                    whatsapp: '',
                    topic: 'Free Guide Download',
                    message: 'Requested Free Zone vs Mainland comparison guide PDF.',
                    source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
                  });
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Full Name *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email Address *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-70 text-white font-bold text-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{isSubmitting ? 'Submitting...' : 'Send & Download the Guide'}</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-teal-soft text-teal flex items-center justify-center mx-auto">
                  <FileText className="w-6 h-6" />
                </div>
                <p className="font-display font-bold text-ink text-lg">Your Guide Is Ready</p>
                <p className="text-ink-muted text-sm">
                  The comparison guide download has started automatically. You can also save another copy below.
                </p>
                <button
                  type="button"
                  onClick={triggerGuideDownload}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal hover:bg-teal-hover text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Again</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* 3. Corporate Tax Readiness Quiz Modal */}
        {modal.type === 'tax-quiz' && (
          <div className="p-6 sm:p-8">
            <div className="pr-8 mb-4">
              <p className="text-xs font-bold text-brand tracking-wide mb-1">5 Quick Questions</p>
              <h3 className="font-display text-2xl font-extrabold text-ink">
                Free Corporate Tax Readiness Check
              </h3>
            </div>

            {!quizSummary ? (
              <form onSubmit={handleQuizSubmit} className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-ink mb-1">1. Where is your business primarily based?</p>
                  <select
                    value={quizState.q1}
                    onChange={(e) => setQuizState((s) => ({ ...s, q1: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-brand outline-none"
                  >
                    <option value="mainland">UAE Mainland</option>
                    <option value="freezone">UAE Free Zone</option>
                    <option value="planning">Still planning</option>
                  </select>
                </div>

                <div>
                  <p className="font-semibold text-ink mb-1">2. Expected annual taxable profit?</p>
                  <select
                    value={quizState.q2}
                    onChange={(e) => setQuizState((s) => ({ ...s, q2: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-brand outline-none"
                  >
                    <option value="under">Below AED 375,000</option>
                    <option value="over">Above AED 375,000</option>
                  </select>
                </div>

                <div>
                  <p className="font-semibold text-ink mb-1">3. Where are most of your customers located?</p>
                  <select
                    value={quizState.q3}
                    onChange={(e) => setQuizState((s) => ({ ...s, q3: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-brand outline-none"
                  >
                    <option value="international">Mostly international / B2B</option>
                    <option value="local">Mostly inside the UAE</option>
                  </select>
                </div>

                <div>
                  <p className="font-semibold text-ink mb-1">
                    4. Do you currently maintain monthly bookkeeping records?
                  </p>
                  <select
                    value={quizState.q4}
                    onChange={(e) => setQuizState((s) => ({ ...s, q4: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-brand outline-none"
                  >
                    <option value="yes">Yes</option>
                    <option value="no">Not yet</option>
                  </select>
                </div>

                <div>
                  <p className="font-semibold text-ink mb-1">
                    5. Is your expected annual revenue approaching the VAT threshold?
                  </p>
                  <select
                    value={quizState.q5}
                    onChange={(e) => setQuizState((s) => ({ ...s, q5: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:border-brand outline-none"
                  >
                    <option value="unsure">Not sure yet</option>
                    <option value="yes">Yes, likely</option>
                    <option value="no">No, below threshold</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-70 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Submitting...' : 'See My Readiness Summary'}
                </button>
              </form>
            ) : (
              <div className="space-y-4 p-5 rounded-2xl bg-surface border border-slate-200">
                <h4 className="font-display font-bold text-ink text-lg">Your Advisory Summary</h4>
                <p className="text-slate-700 text-sm leading-relaxed">{quizSummary}</p>
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenBooking('Tax advisory')}
                    className="flex-1 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Book a Free Consultation
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuizSummary(null)}
                    className="py-3 px-4 rounded-xl bg-white border border-slate-300 text-ink font-semibold text-sm hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Retake Check
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 4. Banking Readiness Review Modal */}
        {modal.type === 'bank-review' && (
          <div className="p-6 sm:p-8">
            <div className="pr-8 mb-4">
              <p className="text-xs font-bold text-teal tracking-wide mb-1">Banking Advisory</p>
              <h3 className="font-display text-xl font-extrabold text-ink mb-1.5">
                Free Banking Readiness Review
              </h3>
              <p className="text-ink-muted text-sm">
                Share your activity and contact details for guidance on preparing bank documents.
              </p>
            </div>

            {!bankDone ? (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (isSubmitting) return;
                  setIsSubmitting(true);
                  const fd = new FormData(e.currentTarget);
                  setBankDone(true);
                  await submitLeadAndRedirect({
                    name: String(fd.get('name') ?? '').trim(),
                    email: String(fd.get('email') ?? '').trim(),
                    whatsapp: String(fd.get('whatsapp') ?? '').trim(),
                    topic: 'Banking guidance',
                    message: `Business Activity: ${String(fd.get('activity') ?? '').trim()}`,
                    source_page: typeof window !== 'undefined' ? window.location.pathname : '/',
                  });
                }}
                className="space-y-3"
              >
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Full Name *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email Address *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  placeholder="WhatsApp Number *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <input
                  type="text"
                  name="activity"
                  required
                  placeholder="Business Activity (e.g., IT Consultancy) *"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-70 text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Submitting...' : 'Review My Bank Documents'}
                </button>
              </form>
            ) : (
              <div className="text-center py-4 space-y-2.5">
                <div className="w-12 h-12 rounded-full bg-teal-soft text-teal flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <p className="font-display font-bold text-ink text-lg">Review Requested</p>
                <p className="text-ink-muted text-sm">
                  Our banking advisor will contact you within one business day with preparation guidance.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-2 px-6 py-2.5 rounded-xl bg-ink text-white text-sm font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        )}

        {/* 5. Guide Article Modal */}
        {modal.type === 'article' && (
          <div>
            <div className="aspect-video w-full overflow-hidden bg-slate-100 rounded-t-3xl">
              <img
                src={modal.article.image}
                alt={modal.article.imageAlt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                <span className="font-bold text-brand">{modal.article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{modal.article.readTime}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-5 leading-tight">
                {modal.article.title}
              </h3>

              <div className="space-y-4 text-slate-700 text-sm sm:text-[15px] leading-relaxed mb-6">
                {modal.article.body.map((section, idx) => (
                  <div key={idx}>
                    {section.heading && (
                      <h4 className="font-display font-bold text-ink text-base mb-1.5">
                        {section.heading}
                      </h4>
                    )}
                    <p>{section.paragraph}</p>
                  </div>
                ))}
              </div>

              <div className="bg-surface border border-slate-200 rounded-2xl p-5 mb-6">
                <p className="font-display font-bold text-ink text-sm mb-2">Key Takeaways</p>
                <ul className="space-y-1.5 text-sm text-slate-700 list-disc list-inside">
                  {modal.article.takeaways.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                  Independent guidance tailored to your business model.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenBooking(modal.article.topic)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors whitespace-nowrap cursor-pointer"
                >
                  Book a Free Consultation
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
