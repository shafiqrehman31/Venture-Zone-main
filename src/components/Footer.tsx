import React from 'react';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { CONTACT_INFO, ConsultationTopic, PageId } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenBooking: (topic?: ConsultationTopic) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBooking }) => {
  return (
    <footer className="bg-charcoal text-slate-300 pt-12 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded-lg cursor-pointer"
              aria-label="Venture Zone Home"
            >
              <BrandLogo variant="dark" className="h-10 w-auto" />
            </button>
            <p className="text-sm text-slate-300 leading-relaxed">
              {CONTACT_INFO.legalEntity}
              <br />
              {CONTACT_INFO.licenseNo}
              <br />
              {CONTACT_INFO.location} · {CONTACT_INFO.hours}
              <br />
              <a href={CONTACT_INFO.emailHref} className="hover:text-white transition-colors">
                {CONTACT_INFO.email}
              </a>{' '}
              ·{' '}
              <a href={CONTACT_INFO.phoneHref} className="hover:text-white transition-colors">
                {CONTACT_INFO.phoneDisplay}
              </a>
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-200 transition-colors"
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
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-200 transition-colors"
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
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-slate-200 transition-colors"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white font-semibold text-sm mb-3 tracking-wide">Consultancy</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('freezone-mainland')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Free Zone vs Mainland
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Consultancy Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tax')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Tax Advisory
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('banking')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Banking Guidance
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white font-semibold text-sm mb-3 tracking-wide">Resources</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('guides')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Guides
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-white font-semibold text-sm mb-3 tracking-wide">Get Started</h4>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onOpenBooking('Other')}
                className="w-full py-2.5 px-4 rounded-xl bg-brand hover:bg-brand-hover text-white font-bold text-xs transition-colors whitespace-nowrap cursor-pointer"
              >
                Book a Free Consultation
              </button>
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-teal hover:bg-teal-hover text-white font-semibold text-xs transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="max-w-3xl text-center sm:text-left leading-relaxed">
            {CONTACT_INFO.disclaimer}
          </p>
          <p className="shrink-0">&copy; 2026 {CONTACT_INFO.legalEntity}.</p>
        </div>
      </div>
    </footer>
  );
};
