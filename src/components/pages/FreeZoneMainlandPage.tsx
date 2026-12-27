import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  COMPARISON_ROWS,
  ConsultationTopic,
  FREE_ZONE_OPTIONS,
} from '../../data/siteData';

interface FreeZoneMainlandPageProps {
  onOpenBooking: (topic?: ConsultationTopic) => void;
  onOpenGuide: () => void;
}

export const FreeZoneMainlandPage: React.FC<FreeZoneMainlandPageProps> = ({
  onOpenBooking,
  onOpenGuide,
}) => {
  return (
    <div className="page-fade">
      <section className="hero-stripe-canvas border-b border-slate-200 py-11 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand font-bold text-xs tracking-wide mb-2">Structure Advisory</p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink mb-4 leading-tight">
            Free Zone vs Mainland in Dubai: Which Suits Your Business?
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            The difference between free zone and mainland comes down to where you want to trade, the office you need and how you plan to grow. Here is a clear comparison, followed by free advice for your situation.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12 space-y-10">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-ink mb-4">
            Structure Comparison Matrix
          </h2>
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-ink text-white text-sm">
                  <th className="py-4 px-6 font-semibold">Criteria</th>
                  <th className="py-4 px-6 font-semibold">Dubai Mainland</th>
                  <th className="py-4 px-6 font-semibold">Free Zone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr key={row.criteria} className={idx % 2 === 1 ? 'bg-surface' : 'bg-white'}>
                    <td className="py-4 px-6 font-bold text-ink">{row.criteria}</td>
                    <td className="py-4 px-6">{row.mainland}</td>
                    <td className="py-4 px-6">{row.freezone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-2.5">
            Corporate tax rates and thresholds are subject to UAE Federal Tax Authority guidelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="spatial-glass rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-ink mb-3.5">
              Mainland vs Free Zone: Questions to Ask Yourself
            </h2>
            <ul className="space-y-2.5 text-slate-700 text-sm">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Will most of your customers be inside the UAE or abroad?</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Do you need a physical office or storefront?</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Which business activities do you plan?</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>How many people will you hire in the first two years?</span>
              </li>
            </ul>
          </div>

          <div className="spatial-glass rounded-2xl p-6">
            <h2 className="font-display text-xl font-bold text-ink mb-3">
              How to Choose the Best Free Zone in the UAE
            </h2>
            <p className="text-ink-muted text-sm leading-relaxed mb-4">
              The best free zone depends on your activity, budget range and growth plans, not on a single ranking. We compare options against your actual needs during the consultation:
            </p>
            <p className="text-sm font-semibold text-ink leading-relaxed">
              {FREE_ZONE_OPTIONS.join(' · ')}
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-ink mb-1.5">
              Not sure which is right for you?
            </h3>
            <p className="text-ink-muted text-sm">
              Speak with an independent consultant or download our plain-language comparison guide.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={() => onOpenBooking('Free Zone vs Mainland')}
              className="px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Book a Free Consultation
            </button>
            <button
              type="button"
              onClick={onOpenGuide}
              className="px-6 py-3.5 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 text-ink font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Download the Free Guide
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
