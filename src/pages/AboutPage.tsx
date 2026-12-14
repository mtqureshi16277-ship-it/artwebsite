import {Link} from 'react-router-dom';
import {ArrowRight, Award, Car, Wrench} from 'lucide-react';
import {CTASection} from '../components/CTASection';
import {PageHeader} from '../components/PageHeader';
import {PageMeta} from '../components/PageMeta';
import {Reveal} from '../components/Reveal';
import {WorkshopImage} from '../components/WorkshopImage';
import {BUSINESS_INFO, IMAGES} from '../data/business';

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us | Art's Automotive — Vancouver, BC"
        description="Learn about Art's Automotive at 675 Clark Drive, Vancouver. Over 28 years of experience servicing domestic and import vehicles with Government Certified Red Seal Technicians."
      />

      <PageHeader
        kicker="About Art's Automotive"
        title="Over 28 Years of Honest Automotive Care in Vancouver"
        description="Built on straightforward mechanical skill, transparent diagnostics, and lasting relationships with drivers across East Vancouver and the Lower Mainland."
        currentPage="About Us"
        backgroundImage={IMAGES.heroBay}
        backgroundAlt="Clean dark charcoal automotive workshop service bay with hydraulic lift"
      />

      {/* Business Story & 28+ Years Experience */}
      <section className="border-b border-white/[0.08] bg-[#0B0C0E] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <div className="group h-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#14161B]">
                <WorkshopImage
                  src={IMAGES.workshopExterior}
                  alt="Automotive repair workshop facade and illuminated service bays in Vancouver"
                  className="h-72 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-96 lg:h-full"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-orange-400">Established Neighborhood Shop</p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                Serving Vancouver Drivers from 675 Clark Drive
              </h2>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-zinc-300">
                <p>
                  For <strong className="text-white">over 28 years</strong>, {BUSINESS_INFO.name}{' '}
                  has been a dependable neighborhood destination for vehicle repair and preventative
                  maintenance at {BUSINESS_INFO.streetAddress} in Vancouver.
                </p>
                <p>
                  Rather than treating vehicles as assembly-line tickets, our approach centers on
                  listening to what you are experiencing behind the wheel, performing careful
                  inspections, and explaining what your car needs clearly before work begins.
                </p>
                <p>
                  From everyday oil changes and brake service to cooling system repairs, electrical
                  charging faults, and check engine light diagnostics, our focus remains practical
                  and honest.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Approach, Red Seal & Domestic/Import */}
      <section className="border-b border-white/[0.08] bg-[#101215] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Reveal delay={0} yOffset={16} className="h-full">
              <div className="group h-full rounded-xl border border-white/[0.08] bg-[#14161B] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/45">
                <Award
                  className="h-6 w-6 text-orange-400 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <h3 className="font-display mt-5 text-2xl font-bold text-white">
                  Government Certified Red Seal Technicians
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Our repairs are handled by {BUSINESS_INFO.certification} who uphold recognized
                  Canadian automotive trade standards across mechanical and electronic vehicle
                  systems.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.07} yOffset={16} className="h-full">
              <div className="group h-full rounded-xl border border-white/[0.08] bg-[#14161B] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/45">
                <Car
                  className="h-6 w-6 text-orange-400 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <h3 className="font-display mt-5 text-2xl font-bold text-white">
                  Domestic &amp; Import Servicing
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  We service both domestic North American models and imported Asian and European
                  vehicles, giving multi-car households one trusted workshop for routine care and
                  repairs.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.14} yOffset={16} className="h-full">
              <div className="group h-full rounded-xl border border-white/[0.08] bg-[#14161B] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/45">
                <Wrench
                  className="h-6 w-6 text-orange-400 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <h3 className="font-display mt-5 text-2xl font-bold text-white">
                  Diagnostic-First Approach
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Combining hands-on mechanical inspection with modern computer and OBD diagnostics
                  helps pinpoint root causes accurately—saving unnecessary part replacements.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Second Workshop Visual Strip */}
          <Reveal delay={0.1}>
            <div className="mt-12 grid grid-cols-1 items-stretch gap-8 rounded-xl border border-white/[0.08] bg-[#14161B] p-6 sm:p-8 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-5">
                <p className="text-sm font-medium text-orange-400">Inside the Workshop</p>
                <h3 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                  Equipped for Modern Diagnostics &amp; Mechanical Care
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Every vehicle brought onto our service floor receives thorough attention—whether
                  it is scheduled maintenance, an electrical charging issue, or an active warning
                  light.
                </p>
                <div className="mt-6">
                  <Link
                    to="/services"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300"
                  >
                    <span>Explore all 8 automotive services</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="group h-full overflow-hidden rounded-lg border border-white/[0.08]">
                  <WorkshopImage
                    src={IMAGES.shopFloor}
                    alt="Clean multi-bay automotive service floor equipped with two-post hydraulic lifts"
                    className="h-64 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-80 lg:h-full"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Speak Directly With Our Service Desk"
        description="Have a question about your vehicle's maintenance schedule or a warning light? Call us Monday through Friday between 8:30 AM and 5:30 PM."
      />
    </>
  );
}
