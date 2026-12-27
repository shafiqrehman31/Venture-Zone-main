import React from 'react';
import { FileText } from 'lucide-react';
import { ASSETS, BANKS_LIST, ConsultationTopic } from '../../data/siteData';

interface BankingGuidancePageProps {
  onOpenBooking: (topic?: ConsultationTopic) => void;
  onOpenBankReview: () => void;
}

const DOCUMENTS_LIST = [
  'Valid passport',
  'Entity records and governance documents',
  'Proof of residential address',
  'Personal bank statements (recent 6 months)',
  'A short business plan outlining products, services, and expected client regions',
];

export const BankingGuidancePage: React.FC<BankingGuidancePageProps> = ({
  onOpenBooking,
  onOpenBankReview,
}) => {
  return (
    <div className="page-fade">
      <section className="hero-stripe-canvas border-b border-slate-200 py-11 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-brand font-bold text-xs tracking-wide mb-2">Banking Advisory</p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink mb-4 leading-tight">
              Choosing the Best Business Bank Account in the UAE
            </h1>
            <p className="text-ink-muted text-base sm:text-lg leading-relaxed">
              The best bank for business in the UAE depends on your activity, turnover and where your clients are. We help you compare options and prepare your documents.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
              <img
                src={ASSETS.bankingSuite}
                alt="Dubai financial district boardroom suite overlooking skyscrapers"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12 space-y-9">
        <div>
          <h2 className="font-display text-2xl font-extrabold text-ink mb-4">
            Digital vs Traditional Banks (General Information)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BANKS_LIST.map((bank) => (
              <div key={bank.name} className="spatial-glass rounded-2xl p-6">
                <div className="flex items-baseline justify-between gap-3 mb-2">
                  <h3 className="font-display font-bold text-ink text-lg">{bank.name}</h3>
                  <span
                    className={`text-xs font-bold shrink-0 ${
                      bank.type === 'Digital' ? 'text-teal' : 'text-slate-600'
                    }`}
                  >
                    {bank.type}
                  </span>
                </div>
                <p className="text-ink-muted text-sm leading-relaxed mb-2">{bank.summary}</p>
                <p className="text-xs text-slate-500">{bank.timeline}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-500 mt-3">
            Onboarding timelines and minimum balance requirements vary by bank; verify current terms directly with each bank.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
          <h2 className="font-display text-xl font-bold text-ink mb-4">
            Documents Banks Usually Ask For
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-700 text-sm">
            {DOCUMENTS_LIST.map((doc, idx) => (
              <li
                key={doc}
                className={`flex items-start gap-2.5 ${idx === DOCUMENTS_LIST.length - 1 ? 'sm:col-span-2' : ''}`}
              >
                <FileText className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-brand-soft border border-brand-border rounded-2xl p-5 text-sm text-ink leading-relaxed">
          <strong>Important Notice:</strong> Account approval is decided solely by the bank after its own compliance checks. Venture Zone provides independent guidance and document preparation advice only.
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-ink mb-1.5">
              Free Banking Readiness Review
            </h3>
            <p className="text-ink-muted text-sm max-w-xl">
              Share your business activity and our advisors will outline what banks typically expect from your profile.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={onOpenBankReview}
              className="px-7 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Review My Bank Documents
            </button>
            <button
              type="button"
              onClick={() => onOpenBooking('Banking guidance')}
              className="px-6 py-3.5 rounded-xl bg-surface hover:bg-slate-100 border border-slate-300 text-ink font-semibold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Book a Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
