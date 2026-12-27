import React, { useState } from 'react';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACT_INFO, ConsultationTopic, NAV_ITEMS, PageId } from '../data/siteData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenBooking: (topic?: ConsultationTopic) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenBooking }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Top Pitch Charcoal Announcement Bar */}
      <div className="bg-charcoal text-white text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-slate-300 font-medium truncate">
            <span className="truncate">
              Dubai Consultancy Desk · {CONTACT_INFO.hours} ·{' '}
              <a href={CONTACT_INFO.phoneHref} className="text-white hover:text-teal transition-colors">
                {CONTACT_INFO.phoneDisplay}
              </a>
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking('Other')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Phone className="w-3 h-3 text-brand" />
              <span>Speak to an Advisor</span>
            </button>
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal hover:bg-teal-hover text-white font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">WhatsApp</span>
              <span className="hidden md:inline">Instant Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 h-16 sm:h-[72px]">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-lg shrink-0 cursor-pointer"
              aria-label="Venture Zone Home"
            >
              <BrandLogo variant="light" className="h-10 sm:h-11 w-auto" />
            </button>

            <nav
              className="hidden xl:flex items-center gap-1 text-[13px] font-semibold text-slate-700"
              aria-label="Main Navigation"
            >
              {NAV_ITEMS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`px-2.5 py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer rounded-t-lg border-b-2 ${
                      active
                        ? 'text-brand font-bold bg-brand-soft border-brand'
                        : 'border-transparent hover:text-brand hover:bg-brand-soft/60'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-teal hover:bg-teal-hover text-white font-semibold text-xs sm:text-sm transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book a Free Consultation</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="xl:hidden p-2.5 rounded-xl border border-slate-200 text-ink hover:bg-slate-50 transition-colors cursor-pointer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {mobileOpen && (
            <div className="xl:hidden pb-4 pt-2 border-t border-slate-100 space-y-1">
              {NAV_ITEMS.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-brand-soft text-brand'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-brand'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="sm:hidden w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book a Free Consultation</span>
              </button>
            </div>
          )}
        </div>
      </header>
    </div>
  );
};
