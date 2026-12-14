import {Link} from 'react-router-dom';
import {ArrowRight, Check, Phone} from 'lucide-react';
import {CTASection} from '../components/CTASection';
import {PageHeader} from '../components/PageHeader';
import {PageMeta} from '../components/PageMeta';
import {Reveal} from '../components/Reveal';
import {WorkshopImage} from '../components/WorkshopImage';
import {BUSINESS_INFO, IMAGES, SERVICES} from '../data/business';

export function ServicesPage() {
  return (
    <>
      <PageMeta
        title="Automotive Services | Art's Automotive — Vancouver, BC"
        description="Explore all 8 services at Art's Automotive: general repair, brake and exhaust, cooling system, computer and OBD diagnostics, battery/starter/alternator, oil changes, tune-ups, and check engine light diagnostics."
      />

      <PageHeader
        kicker="Our Services"
        title="Complete Mechanical, Electrical & Diagnostic Services"
        description="Eight specialized service areas covering routine maintenance, mechanical repairs, and modern computer & OBD diagnostics for domestic and import vehicles."
        currentPage="Services"
        backgroundImage={IMAGES.shopFloor}
        backgroundAlt="Multi-bay automotive workshop interior with hydraulic lifts"
      />

      {/* Quick Jump Anchor Bar */}
      <nav aria-label="Service Sections" className="border-b border-white/[0.08] bg-[#0B0C0E] py-4">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-2 px-4 sm:px-6">
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-lg border border-white/[0.08] bg-[#14161B] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-500/50 hover:text-orange-400 active:scale-[0.98] whitespace-nowrap"
            >
              <span className="mr-1.5 font-mono text-orange-400 tabular-nums">
                {service.number}
              </span>
              {service.title}
            </a>
          ))}
        </div>
      </nav>

      {/* 8 Individual Detailed Service Sections */}
      <section className="bg-[#0B0C0E] py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] divide-y divide-white/[0.08] px-4 sm:px-6">
          {SERVICES.map((service, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 py-14 first:pt-4 last:pb-4"
              >
                <Reveal yOffset={20}>
                  <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
                    {/* Image Column */}
                    <div
                      className={`lg:col-span-5 ${
                        isReversed ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <div className="group aspect-[4/3] h-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#14161B] lg:aspect-auto lg:min-h-[340px]">
                        <WorkshopImage
                          src={service.image}
                          alt={service.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>

                    {/* Detail Column */}
                    <div
                      className={`flex flex-col justify-center lg:col-span-7 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div className="flex items-center gap-3 text-xs font-medium text-zinc-400">
                        <span className="font-mono text-orange-400 tabular-nums">
                          {service.number}
                        </span>
                        <span aria-hidden="true" className="text-zinc-600">
                          ·
                        </span>
                        <span>{service.shortLabel}</span>
                      </div>

                      <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        {service.title}
                      </h2>

                      <p className="mt-4 text-base leading-relaxed text-zinc-300">
                        {service.description}
                      </p>

                      <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#121419] p-5">
                        <h3 className="text-xs font-semibold tracking-wide text-zinc-200">
                          Benefits of Professional Maintenance
                        </h3>
                        <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
                          {service.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-start gap-2.5">
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-orange-400"
                                aria-hidden="true"
                              />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <a
                          href={BUSINESS_INFO.phoneHref}
                          className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-orange-400 active:scale-[0.98] whitespace-nowrap"
                        >
                          <Phone
                            className="h-4 w-4 transition-transform duration-150 group-hover:-rotate-6"
                            aria-hidden="true"
                          />
                          <span>Call Now · {BUSINESS_INFO.phoneDisplay}</span>
                        </a>

                        <Link
                          to={`/contact?service=${encodeURIComponent(service.title)}`}
                          className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#14161B] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-500/60 hover:text-orange-400 active:scale-[0.98] whitespace-nowrap"
                        >
                          <span>Enquire Online</span>
                          <ArrowRight
                            className="h-4 w-4 text-orange-400 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <CTASection
        title="Not Sure Which Service Your Vehicle Needs?"
        description="Describe your symptoms by phone or submit a demonstration enquiry and our technicians can point you toward the right inspection."
      />
    </>
  );
}
