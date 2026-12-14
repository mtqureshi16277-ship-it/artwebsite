import {Link} from 'react-router-dom';
import {ArrowRight, Phone} from 'lucide-react';
import {BUSINESS_INFO} from '../data/business';
import {Reveal} from './Reveal';

interface CTASectionProps {
  kicker?: string;
  title: string;
  description: string;
  primaryActionLabel?: string;
  primaryActionTo?: string;
}

export function CTASection({
  kicker = 'Appointment & Service Enquiries',
  title,
  description,
  primaryActionLabel = 'Send an Enquiry',
  primaryActionTo = '/contact',
}: CTASectionProps) {
  return (
    <section className="border-b border-white/[0.08] bg-[#101215] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-8 rounded-xl border border-white/[0.08] bg-[#14161B] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-orange-400">{kicker}</p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                {title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">{description}</p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-orange-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 whitespace-nowrap shrink-0"
              >
                <Phone
                  className="h-4 w-4 transition-transform duration-150 group-hover:-rotate-6"
                  aria-hidden="true"
                />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <Link
                to={primaryActionTo}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#1B1E25] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-500/60 hover:bg-[#22262F] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 whitespace-nowrap shrink-0"
              >
                <span>{primaryActionLabel}</span>
                <ArrowRight
                  className="h-4 w-4 text-orange-400 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
