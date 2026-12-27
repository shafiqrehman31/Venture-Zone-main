import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import {
  ALL_CONSULTATION_TOPICS,
  CONTACT_INFO,
  ConsultationTopic,
  TIME_SLOTS,
} from '../../data/siteData';
import { submitLeadAndRedirect } from '../../utils/formHandler';

const TOPICS = ALL_CONSULTATION_TOPICS;

export const ContactPage: React.FC = () => {
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [topic, setTopic] = useState<ConsultationTopic>('Company formation advice');
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    const fd = new FormData(e.currentTarget);
    const userMsg = String(fd.get('message') ?? '').trim();
    setSubmitted(true);
    await submitLeadAndRedirect({
      name: String(fd.get('name') ?? '').trim(),
      email: String(fd.get('email') ?? '').trim(),
      whatsapp: String(fd.get('whatsapp') ?? '').trim(),
      topic,
      message: userMsg
        ? `Preferred slot: ${selectedSlot}. ${userMsg}`
        : `Preferred slot: ${selectedSlot}`,
      source_page: typeof window !== 'undefined' ? window.location.pathname : '/contact',
    });
  };

  return (
    <div className="page-fade">
      <section className="hero-stripe-canvas border-b border-slate-200 py-11 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand font-bold text-xs tracking-wide mb-2">Get In Touch</p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink mb-4 leading-tight">
            Book Your Free Business Consultation
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            Tell us about your plans and an advisor will contact you within one business day.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Consultation Form */}
          <div className="lg:col-span-7 spatial-glass rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-ink mb-5">
              Select a Preferred Time &amp; Send Your Details
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2">
                  Preferred Consultation Time (GST)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2.5 px-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                        selectedSlot === slot
                          ? 'bg-brand text-white border-brand'
                          : 'border-slate-300 text-slate-700 hover:border-brand/60 bg-white'
                      }`}
                    >
                      {slot.replace(' · ', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-ink mb-1">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-ink mb-1">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none text-sm"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-ink mb-1">
                    WhatsApp Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="whatsapp"
                    type="tel"
                    required
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none text-sm"
                    placeholder={CONTACT_INFO.phoneDisplay}
                  />
                </div>
                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-ink mb-1">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as ConsultationTopic)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none text-sm bg-white"
                  >
                    {TOPICS.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-ink mb-1">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-brand/30 focus:border-brand outline-none text-sm"
                  placeholder="Briefly tell us about your business goals..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-brand hover:bg-brand-hover disabled:opacity-70 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                {isSubmitting ? 'Submitting...' : 'Book a Free Consultation'}
              </button>

              {submitted && (
                <div className="p-4 rounded-xl bg-teal-soft border border-teal-border text-ink text-sm flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                  <div>
                    <strong>Thank you!</strong> Your consultation request for {selectedSlot} has been received. An advisor will contact you within one business day.
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Direct Contact Card */}
          <div className="lg:col-span-5 spatial-glass rounded-2xl p-6 sm:p-7 space-y-5">
            <h2 className="font-display text-xl font-bold text-ink">Direct Contact</h2>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 rounded-xl bg-teal hover:bg-teal-hover text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Talk to an Advisor on WhatsApp</span>
            </a>

            <div className="space-y-4 text-sm text-slate-700 pt-1">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-brand shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-ink">Phone</div>
                  <a href={CONTACT_INFO.phoneHref} className="hover:text-brand transition-colors">
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-brand shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-ink">Email</div>
                  <a href={CONTACT_INFO.emailHref} className="hover:text-brand transition-colors">
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-ink">Location</div>
                  <div>{CONTACT_INFO.location}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-brand shrink-0 mt-1" />
                <div>
                  <div className="font-semibold text-ink">Opening Hours</div>
                  <div>{CONTACT_INFO.hours}</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center gap-2.5">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-surface border border-slate-200 flex items-center justify-center text-ink hover:text-brand transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.53 8.22C14.72 8.22 13.91 9.21 13.46 9.91V8.5H10.09C10.14 9.48 10.09 19.5 10.09 19.5H13.46V13.36C13.46 13.02 13.49 12.69 13.59 12.45C13.86 11.78 14.47 11.09 15.51 11.09C16.86 11.09 17.4 12.12 17.4 13.62V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-lg bg-surface border border-slate-200 flex items-center justify-center text-ink hover:text-brand transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-9 h-9 rounded-lg bg-surface border border-slate-200 flex items-center justify-center text-ink hover:text-brand transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
