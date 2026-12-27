import React from 'react';
import { Check } from 'lucide-react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { ASSETS, CONTACT_INFO, ConsultationTopic, SERVICES_LIST } from '../../data/siteData';

interface ServicesPageProps {
  onOpenBooking: (topic?: ConsultationTopic) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onOpenBooking }) => {
  return (
    <div className="page-fade">
      {/* Section 1: Hero */}
      <section className="hero-stripe-canvas border-b border-slate-200 py-11 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-brand font-bold text-xs tracking-wide mb-2">Advisory Services</p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink mb-4 leading-tight">
              Business Consultancy Services in Dubai
            </h1>
            <p className="text-ink-muted text-base sm:text-lg leading-relaxed mb-6 max-w-2xl">
              From company formation advice to your first year of trading, our management consultancy in Dubai gives you practical, independent advice at each step: the right structure, the right licence type and a clear view of the costs to plan for.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking('Company formation advice')}
              className="px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Book a Free Consultation
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
              <img
                src={ASSETS.difcArch}
                alt="DIFC architectural archway office building in Dubai"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2, 3, 4 */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12 space-y-10">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-6">
            Our Business Consulting Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICES_LIST.map((service, idx) => (
              <div
                key={service.title}
                className="spatial-glass rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-brand mb-2 tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </p>
                  <h3 className="font-display text-lg font-bold text-ink mb-2">{service.title}</h3>
                  <p className="text-ink-muted text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBooking(service.topic)}
                  className="w-full py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Book a Free Consultation
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Section 3: Why Work With Us */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display text-xl font-bold text-ink mb-3.5">
              Why Work With Management Consultants Like Ours
            </h2>
            <ul className="space-y-2.5 text-slate-700 text-sm">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>
                  Local knowledge of how UAE structures, licences, tax and banking fit together
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Independent advice with no package to sell</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>Written recommendations you can act on immediately</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>A clear view of your costs before you commit</span>
              </li>
            </ul>
          </div>

          {/* Section 4: Who We Work With */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="font-display text-xl font-bold text-ink mb-3.5">Who We Work With</h2>
            <ul className="space-y-2.5 text-slate-700 text-sm">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <span>First-time founders entering the UAE market</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <span>SMEs expanding regional operations into Dubai</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-teal shrink-0 mt-0.5" />
                <span>Independent consultants and remote founders</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 5: Final Call to Action */}
        <div className="spatial-glass rounded-3xl p-7 sm:p-10 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-2.5">
            Not Sure Where to Start?
          </h2>
          <p className="text-ink-muted text-sm sm:text-base mb-6 max-w-xl mx-auto">
            Book a free 30-minute consultation and get company formation advice for your business.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenBooking('Company formation advice')}
              className="px-7 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Book a Free Consultation
            </button>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-xl bg-teal hover:bg-teal-hover text-white font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
