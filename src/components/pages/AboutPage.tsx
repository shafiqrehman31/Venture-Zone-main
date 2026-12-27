import React from 'react';
import { ASSETS, CONTACT_INFO, ConsultationTopic, TEAM_MEMBERS } from '../../data/siteData';

interface AboutPageProps {
  onOpenBooking: (topic?: ConsultationTopic) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onOpenBooking }) => {
  return (
    <div className="page-fade">
      {/* Intro Hero */}
      <section className="hero-stripe-canvas border-b border-slate-200 py-11 sm:py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-brand font-bold text-xs tracking-wide mb-2">About Us</p>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-ink mb-4 leading-tight">
            About Venture Zone: Independent Business Consultants in Dubai
          </h1>
          <p className="text-ink-muted text-base sm:text-lg max-w-3xl leading-relaxed">
            Venture Zone was founded to give international entrepreneurs and SMEs clear, unbiased advice before making major decisions in the UAE. As an independent consultancy, we focus purely on strategy, structure planning, tax readiness, and banking guidance—with no packages to push.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-11 sm:py-12 space-y-11">
        {/* Unbiased Strategy Before Any Commitment — with attached DIFC architectural archway photo */}
        <div className="spatial-glass rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
              <img
                src={ASSETS.difcArch}
                alt="DIFC architectural archway office building in Dubai"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold text-teal tracking-wide">Advisory Approach</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
              Unbiased Strategy Before Any Commitment
            </h2>
            <p className="text-ink-muted text-sm sm:text-[15px] leading-relaxed">
              We review your activities, ownership goals, and cross-border cash flows before recommending a Free Zone or Mainland path. Every founder receives clear written notes covering tax readiness and bank documentation expectations.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking('Business planning')}
              className="px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Book a Free Consultation
            </button>
          </div>
        </div>

        {/* Advisory Team — upgraded with realistic executive portraits */}
        <div>
          <div className="mb-6">
            <p className="text-brand font-bold text-xs tracking-wide mb-1">Leadership</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
              Our Advisory Team
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs text-center flex flex-col"
              >
                <div className="pt-7 px-6">
                  <div className="w-28 h-28 rounded-full overflow-hidden mx-auto border border-slate-200 shadow-xs bg-slate-100">
                    <img
                      src={member.portrait}
                      alt={`${member.name}, ${member.role}`}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <div className="p-6 pt-4">
                  <h3 className="font-display font-bold text-ink text-lg">{member.name}</h3>
                  <p className={`text-sm font-semibold mb-2.5 ${member.accent}`}>{member.role}</p>
                  <p className="text-ink-muted text-sm leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Entity & Location — with attached Dubai skyline boardroom suite photo */}
        <div className="spatial-glass rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
            <div>
              <p className="text-xs font-bold text-brand tracking-wide mb-1">
                Legal Entity &amp; Location
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-ink mb-3">
                Transparent Operations in Dubai
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-slate-200">
              <div>
                <h3 className="font-display font-bold text-ink text-sm mb-1">Location</h3>
                <p className="text-ink-muted text-sm leading-relaxed">{CONTACT_INFO.location}</p>
                <p className="text-slate-500 text-xs mt-1">{CONTACT_INFO.hours}</p>
              </div>
              <div>
                <h3 className="font-display font-bold text-ink text-sm mb-1">Legal Entity Details</h3>
                <p className="text-ink-muted text-sm leading-relaxed">
                  {CONTACT_INFO.legalEntity}
                  <br />
                  {CONTACT_INFO.licenseNo}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100">
              <img
                src={ASSETS.bankingSuite}
                alt="Dubai skyline boardroom suite"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
