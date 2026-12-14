import {Clock, MapPin, Phone} from 'lucide-react';
import {BUSINESS_INFO} from '../data/business';

export function AnnouncementBar() {
  return (
    <div className="border-b border-white/[0.08] bg-[#07080A] text-xs text-zinc-300">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-orange-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm whitespace-nowrap shrink-0"
          >
            <Phone className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
            <span className="font-mono tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
          </a>

          <span className="hidden text-zinc-600 sm:inline" aria-hidden="true">
            ·
          </span>

          <span className="hidden items-center gap-1.5 text-zinc-400 sm:inline-flex whitespace-nowrap">
            <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            {BUSINESS_INFO.fullAddress}
          </span>
        </div>

        <div className="flex items-center gap-4 text-zinc-400 whitespace-nowrap">
          <span className="hidden items-center gap-1.5 md:inline-flex">
            <Clock className="h-3.5 w-3.5 text-orange-500" aria-hidden="true" />
            <span>Mon–Fri: 8:30 AM – 5:30 PM</span>
          </span>
          <span className="hidden text-zinc-600 md:inline" aria-hidden="true">
            ·
          </span>
          <span>Unofficial Redesign Concept</span>
        </div>
      </div>
    </div>
  );
}
