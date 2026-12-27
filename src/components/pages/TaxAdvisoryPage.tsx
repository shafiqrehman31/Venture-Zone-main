import React from 'react';
import { CheckCircle2, Landmark, ReceiptText } from 'lucide-react';
import { ConsultationTopic } from '../../data/siteData';

interface TaxAdvisoryPageProps {
  onOpenBooking: (topic?: ConsultationTopic) => void;
  onOpenTaxQuiz: () => void;
}

export const TaxAdvisoryPage: React.FC<TaxAdvisoryPageProps> = ({
  onOpenBooking,
  onOpenTaxQuiz,
}) => {
  return (
    <div className="page-fade">
      <section className="hero-stripe-canvas border-b border-slate-200 py-11 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand font-bold text-xs tracking-wide mb-2">Tax Consultancy UAE</p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink mb-4 leading-tight">
            Corporate Tax and VAT Consultants in the UAE
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            UAE corporate tax rules and VAT thresholds affect every new business. Our tax consultancy explains what applies to you and how to plan with clarity.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12 space-y-9">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="spatial-glass rounded-2xl p-6 sm:p-7">
            <div className="w-11 h-11 rounded-xl bg-brand-soft text-brand flex items-center justify-center mb-3.5">
              <Landmark className="w-5 h-5" />
            </div>
            <h2 className="font-display text-xl font-bold text-ink mb-3">Corporate Tax Advisory</h2>
            <ul className="space-y-2.5 text-slate-700 text-sm">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Whether your business falls under 0% or 9%</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Qualifying income rules for free zone businesses</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Record-keeping and reporting deadlines to plan for</span>
              </li>
            </ul>
          </div>

          <div className="spatial-glass rounded-2xl p-6 sm:p-7">
            <div className="w-11 h-11 rounded-xl bg-teal-soft text-teal flex items-center justify-center mb-3.5">
              <ReceiptText className="w-5 h-5" />
            </div>
            <h2 className="font-display text-xl font-bold text-ink mb-3">VAT Advisory</h2>
            <ul className="space-y-2.5 text-slate-700 text-sm">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <span>Whether your turnover reaches statutory VAT thresholds</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <span>How VAT affects your pricing and invoices</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <span>Preparing cleanly for ongoing filing workflows</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Corporate tax rates and thresholds are subject to UAE Federal Tax Authority guidelines.
        </p>

        <div className="bg-brand-soft border border-brand-border rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-xs font-bold text-brand tracking-wide mb-1.5">
              Interactive Advisory Tool
            </p>
            <h3 className="font-display text-2xl font-extrabold text-ink mb-1.5">
              Free Corporate Tax Readiness Check
            </h3>
            <p className="text-ink-muted text-sm max-w-xl">
              Answer five quick questions to see a plain-language summary of what applies to your business.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={onOpenTaxQuiz}
              className="px-7 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors shadow-xs whitespace-nowrap cursor-pointer"
            >
              Check My Tax Readiness
            </button>
            <button
              type="button"
              onClick={() => onOpenBooking('Tax advisory')}
              className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-ink font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Book a Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
