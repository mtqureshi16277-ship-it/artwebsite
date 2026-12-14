import {Link} from 'react-router-dom';
import {Clock, ExternalLink, Mail, MapPin, Phone} from 'lucide-react';
import {BUSINESS_INFO} from '../data/business';
import {Reveal} from './Reveal';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#07080A] py-14 text-zinc-400">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 border-b border-white/[0.08] pb-10 md:grid-cols-12">
            {/* Brand & Info */}
            <div className="md:col-span-4">
              <Link
                to="/"
                className="font-display inline-block text-2xl font-bold tracking-tight text-white transition-colors duration-150 hover:text-orange-400 sm:text-[1.75rem]"
              >
                {BUSINESS_INFO.wordmark}
              </Link>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
                Keeping Vancouver drivers on the road with honest automotive repair, diagnostics,
                and maintenance for over 28 years.
              </p>
              <p className="mt-3 text-xs font-medium text-zinc-300">
                {BUSINESS_INFO.certification}
              </p>
            </div>

            {/* Pages */}
            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-wide text-zinc-200">Pages</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  {label: 'Home', to: '/'},
                  {label: 'About Us', to: '/about'},
                  {label: 'Services', to: '/services'},
                  {label: 'Gallery', to: '/gallery'},
                  {label: 'Contact', to: '/contact'},
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-block transition-all duration-150 hover:translate-x-0.5 hover:text-orange-400"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wide text-zinc-200">Shop Hours</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {BUSINESS_INFO.hours.map((entry) => (
                  <li key={entry.days} className="group flex items-start gap-2">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-orange-500 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-medium text-zinc-200">{entry.days}</p>
                      <p className="font-mono text-xs text-zinc-400 tabular-nums">{entry.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-wide text-zinc-200">Contact</h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="group flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-orange-500 transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_INFO.fullAddress}</span>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="group inline-flex items-center gap-2.5 font-mono tabular-nums text-zinc-200 transition-colors duration-150 hover:text-orange-400"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-orange-500 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                      aria-hidden="true"
                    />
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="group inline-flex items-center gap-2.5 text-zinc-200 transition-colors duration-150 hover:text-orange-400"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-orange-500 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>{BUSINESS_INFO.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BUSINESS_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-xs text-zinc-400 underline decoration-zinc-700 underline-offset-4 transition-colors duration-150 hover:text-white"
                  >
                    <span>Official website: artsauto.ca</span>
                    <ExternalLink
                      className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-zinc-500 lg:flex-row lg:items-center">
            <p>
              {BUSINESS_INFO.name} · {BUSINESS_INFO.fullAddress}
            </p>
            <p className="text-zinc-400">{BUSINESS_INFO.conceptDisclaimer}</p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
