import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  ChevronDown,
  FileDown,
  FileSpreadsheet,
  FileText,
  Landmark,
  Scale,
  ShieldCheck,
  Star,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import {
  CONTACT_INFO,
  ConsultationTopic,
  FAQS,
  HERO_TOPICS,
  PageId,
  REVIEWS,
} from '../../data/siteData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (topic?: ConsultationTopic) => void;
  onOpenGuide: () => void;
}

const TopicIcon: React.FC<{ icon: 'building' | 'scale' | 'chart' | 'tax' | 'bank' }> = ({
  icon,
}) => {
  switch (icon) {
    case 'building':
      return <Building2 className="w-4 h-4" />;
    case 'scale':
      return <Scale className="w-4 h-4" />;
    case 'chart':
      return <TrendingUp className="w-4 h-4" />;
    case 'tax':
      return <FileSpreadsheet className="w-4 h-4" />;
    case 'bank':
      return <Landmark className="w-4 h-4" />;
  }
};

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenBooking,
  onOpenGuide,
}) => {
  const [selectedHeroTopic, setSelectedHeroTopic] = useState<ConsultationTopic>(
    'Company formation advice'
  );
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const scrollToReviews = () => {
    const el = document.getElementById('home-reviews');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page-fade">
      {/* Hero Section with subtle vertical architectural pastel stripe grid */}
      <section className="hero-stripe-canvas border-b border-slate-200 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
            {/* Left Hero Column */}
            <div className="lg:col-span-6 spatial-glass p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
              <div>
                <p className="text-brand text-xs font-bold tracking-wide mb-3">
                  Independent Business Consultancy · Free 30-Minute Consultation
                </p>
                <h1 className="font-display text-3xl sm:text-[42px] lg:text-[46px] font-extrabold tracking-tight leading-[1.12] text-ink mb-4">
                  Business Consultancy in Dubai for Founders Who Want the Right Start
                </h1>
                <p className="text-ink-muted text-[15px] sm:text-base leading-relaxed mb-5">
                  Venture Zone is an independent team of business consultants in the UAE. We help you choose the right structure, plan your business and prepare for tax and banking, so every decision is made with clear advice.
                </p>

                <ul className="space-y-2.5 text-sm font-semibold text-ink mb-6">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-soft text-teal flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <span>Independent advice tailored to your business model</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-soft text-teal flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <span>Clear written recommendation after every consultation</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-teal-soft text-teal flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" strokeWidth={3} />
                    </span>
                    <span>Corporate tax, VAT &amp; banking document guidance</span>
                  </li>
                </ul>
              </div>

              <div>
                <div className="flex flex-col sm:flex-row gap-3 mb-5">
                  <button
                    type="button"
                    onClick={() => onOpenBooking('Other')}
                    className="px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors shadow-xs whitespace-nowrap cursor-pointer"
                  >
                    Book a Free Consultation
                  </button>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 rounded-xl bg-teal hover:bg-teal-hover text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-xs whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Talk to an Advisor on WhatsApp</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={scrollToReviews}
                  className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] text-slate-600 hover:text-brand transition-colors text-left cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1 text-amber-500 font-bold tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-amber-500" /> 4.9/5
                  </span>
                  <span className="font-semibold text-ink">from 300+ Google reviews</span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span>300+ founders advised</span>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span>8+ years in Dubai</span>
                </button>
              </div>
            </div>

            {/* Right Hero Column: Quick Consultation Selector */}
            <div className="lg:col-span-6 flex">
              <div className="spatial-glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between w-full">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold text-ink">
                      Quick Consultation Selector
                    </h2>
                    <span className="text-xs font-semibold text-teal whitespace-nowrap shrink-0">
                      Free 30-Min Call
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden mb-4">
                    <div className="w-1/2 h-full bg-gradient-to-r from-brand to-teal rounded-full" />
                  </div>
                  <p className="text-sm text-ink-muted mb-5">
                    Choose the advisory topic you would like to discuss with a consultant:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                    {HERO_TOPICS.map(({ topic, label, subtitle, icon, featured }) => {
                      const active = selectedHeroTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setSelectedHeroTopic(topic)}
                          className={`text-left p-4 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                            featured ? 'sm:col-span-2' : ''
                          } ${
                            active
                              ? 'border-brand bg-brand-soft ring-1 ring-brand'
                              : 'border-slate-200 bg-white hover:border-brand/50'
                          }`}
                        >
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                              active ? 'bg-brand text-white' : 'bg-slate-100 text-ink'
                            }`}
                          >
                            <TopicIcon icon={icon} />
                          </span>
                          <div className="min-w-0">
                            <div className="font-bold text-ink text-sm leading-snug">{label}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{subtitle}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="px-4 py-3 rounded-xl bg-surface border border-slate-200 text-xs text-slate-600 mb-4 flex items-center justify-between gap-2">
                    <span>Selected focus:</span>
                    <strong className="text-ink truncate">
                      {HERO_TOPICS.find((t) => t.topic === selectedHeroTopic)?.label ??
                        selectedHeroTopic}
                    </strong>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBooking(selectedHeroTopic)}
                    className="w-full py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Book a Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Help With */}
      <section className="bg-surface/90 py-12 sm:py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <p className="text-brand font-bold text-xs tracking-wide mb-1.5">What We Help With</p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-ink">
              Business Consulting Services in Dubai
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="spatial-glass rounded-2xl p-6 hover:border-brand/50 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-brand-soft text-brand flex items-center justify-center mb-4">
                  <Scale className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink mb-2">
                  Free Zone vs Mainland Advice
                </h3>
                <p className="text-ink-muted text-sm leading-relaxed mb-5">
                  Compare structures by activity, cost range and market access before you decide.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('freezone-mainland')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-hover transition-colors cursor-pointer"
              >
                <span>Compare Free Zone vs Mainland</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>

            <div className="spatial-glass rounded-2xl p-6 hover:border-brand/50 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-brand-soft text-brand flex items-center justify-center mb-4">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink mb-2">
                  Business Planning &amp; Market Entry
                </h3>
                <p className="text-ink-muted text-sm leading-relaxed mb-5">
                  Business plans, feasibility reviews and market entry advice for the UAE.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-hover transition-colors cursor-pointer"
              >
                <span>View Consultancy Services</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>

            <div className="spatial-glass rounded-2xl p-6 hover:border-brand/50 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-brand-soft text-brand flex items-center justify-center mb-4">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink mb-2">Tax Advisory</h3>
                <p className="text-ink-muted text-sm leading-relaxed mb-5">
                  Corporate tax and VAT advice so you understand your obligations from day one.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('tax')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-hover transition-colors cursor-pointer"
              >
                <span>Explore Tax Advisory</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>

            <div className="spatial-glass rounded-2xl p-6 hover:border-brand/50 transition-colors flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-brand-soft text-brand flex items-center justify-center mb-4">
                  <Landmark className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-ink mb-2">Banking Guidance</h3>
                <p className="text-ink-muted text-sm leading-relaxed mb-5">
                  Know which bank suits your business and what documents to prepare.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('banking')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-hover transition-colors cursor-pointer"
              >
                <span>See Banking Guidance</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Venture Zone */}
      <section className="bg-white/95 py-12 sm:py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-brand font-bold text-xs tracking-wide mb-1.5">Why Venture Zone</p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-ink mb-3">
                Why Founders Choose Our Business Consultants
              </h2>
              <p className="text-ink-muted text-sm sm:text-base leading-relaxed mb-5">
                Independent, practical advice with no sales packages—focused on structure clarity, tax readiness, and banking preparation.
              </p>
              <button
                type="button"
                onClick={() => onOpenBooking('Business planning')}
                className="px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
              >
                Book a Free Consultation
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-surface border border-slate-200">
                <ShieldCheck className="w-5 h-5 text-brand mb-2.5" />
                <h3 className="font-display font-bold text-ink mb-1">Independent advice</h3>
                <p className="text-ink-muted text-sm">
                  We recommend what fits your business, not a package.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-surface border border-slate-200">
                <FileText className="w-5 h-5 text-brand mb-2.5" />
                <h3 className="font-display font-bold text-ink mb-1">Written recommendations</h3>
                <p className="text-ink-muted text-sm">
                  Clear, written recommendations after every consultation.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-surface border border-slate-200">
                <Award className="w-5 h-5 text-brand mb-2.5" />
                <h3 className="font-display font-bold text-ink mb-1">Experienced advisors</h3>
                <p className="text-ink-muted text-sm">8+ years advising founders and SMEs in Dubai.</p>
              </div>
              <div className="p-5 rounded-2xl bg-surface border border-slate-200">
                <UserCheck className="w-5 h-5 text-brand mb-2.5" />
                <h3 className="font-display font-bold text-ink mb-1">One point of contact</h3>
                <p className="text-ink-muted text-sm">
                  Dedicated guidance from first call to follow-up.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-surface/90 py-12 sm:py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <p className="text-brand font-bold text-xs tracking-wide mb-1.5">Simple Process</p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-ink">
              How Our Consultation Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            {[
              {
                step: '01',
                title: 'Book your slot',
                text: 'Book a free consultation at a time that suits you.',
              },
              {
                step: '02',
                title: 'Share your goals',
                text: 'Tell us about your business and goals.',
              },
              {
                step: '03',
                title: 'Written recommendation',
                text: 'Receive a written recommendation on structure, costs to plan for and next steps.',
              },
              {
                step: '04',
                title: 'Ongoing clarity',
                text: 'Get follow-up advice on tax and banking when you need it.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-white p-6 rounded-2xl border border-slate-200">
                <span className="w-9 h-9 rounded-full bg-brand text-white font-display font-bold text-sm flex items-center justify-center mb-3 tabular-nums">
                  {item.step}
                </span>
                <p className="font-display font-bold text-ink text-base mb-1">{item.title}</p>
                <p className="text-ink-muted text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => onOpenBooking('Other')}
              className="px-8 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm sm:text-base transition-colors shadow-xs cursor-pointer"
            >
              Book a Free Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="home-reviews" className="bg-white/95 py-12 sm:py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <p className="text-brand font-bold text-xs tracking-wide mb-1.5">Client Feedback</p>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-ink">
                What Founders Say About Our Consultancy
              </h2>
            </div>
            <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-surface border border-slate-200 shrink-0">
              <div className="flex items-center gap-0.5 text-amber-500">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-500" />
                ))}
              </div>
              <div className="text-sm">
                <div className="font-extrabold text-ink tabular-nums">4.9 / 5 Google Rating</div>
                <div className="text-slate-500 text-xs">300+ verified reviews</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {REVIEWS.map((review) => (
              <div
                key={review.name}
                className="bg-surface border border-slate-200 rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-0.5 text-amber-500 mb-3">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm leading-relaxed mb-4">"{review.quote}"</p>
                </div>
                <div>
                  <div className="font-bold text-ink text-sm">{review.name}</div>
                  <div className="text-slate-500 text-xs">{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Guide Banner & FAQ */}
      <section className="bg-surface/90 py-12 sm:py-14 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-11">
          <div className="spatial-glass rounded-3xl p-7 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-brand text-xs font-bold tracking-wide mb-2">Free PDF Guide</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-2">
                Free Guide: Free Zone vs Mainland in the UAE
              </h2>
              <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                A plain-language comparison of ownership, market access, office needs and tax for each structure.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenGuide}
              className="shrink-0 px-7 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm sm:text-base transition-colors shadow-xs inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <FileDown className="w-4 h-4" />
              <span>Download the Free Guide</span>
            </button>
          </div>

          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink text-center mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left font-bold text-ink hover:bg-slate-50 transition-colors cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-brand shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-4 text-ink-muted text-sm leading-relaxed border-t border-slate-100 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white/95 py-12 sm:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-ink mb-3">
            Talk to a Business Consultant in Dubai Today
          </h2>
          <p className="text-ink-muted text-base sm:text-lg mb-6">
            Book a free 30-minute consultation and get clear advice for your next step.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenBooking('Other')}
              className="px-8 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm sm:text-base transition-colors shadow-xs whitespace-nowrap cursor-pointer"
            >
              Book a Free Consultation
            </button>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-xl bg-teal hover:bg-teal-hover text-white font-semibold text-sm sm:text-base transition-colors inline-flex items-center justify-center gap-2 shadow-xs whitespace-nowrap"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
