import {BUSINESS_INFO} from '../data/business';
import {Reveal} from './Reveal';

const TRUST_METRICS = [
  {
    value: '28+ Years',
    label: 'Serving Vancouver',
    detail: 'Established neighborhood repair at 675 Clark Drive',
  },
  {
    value: 'Red Seal',
    label: 'Certified Technicians',
    detail: 'Government Certified Red Seal Technicians on staff',
  },
  {
    value: 'Domestic & Import',
    label: 'All Makes Serviced',
    detail: 'Complete repair and maintenance for North American and import vehicles',
  },
  {
    value: BUSINESS_INFO.phoneDisplay,
    label: 'Mon–Fri: 8:30 AM – 5:30 PM',
    detail: 'Closed Saturday & Sunday · Direct shop telephone',
    href: BUSINESS_INFO.phoneHref,
  },
];

export function TrustSection() {
  return (
    <section
      aria-label="Experience and Shop Credentials"
      className="border-b border-white/[0.08] bg-[#101215]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {TRUST_METRICS.map((item, index) => (
            <Reveal
              key={item.label}
              delay={index * 0.06}
              yOffset={12}
              className="py-7 sm:px-6 sm:first:pl-0 sm:last:pr-0"
            >
              {item.href ? (
                <a
                  href={item.href}
                  className="font-display block text-2xl font-bold tracking-tight text-orange-400 tabular-nums transition-colors duration-150 hover:text-orange-300 sm:text-3xl"
                >
                  {item.value}
                </a>
              ) : (
                <p className="font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-3xl">
                  {item.value}
                </p>
              )}
              <p className="mt-1.5 text-sm font-semibold text-zinc-200">{item.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
