import {Link} from 'react-router-dom';
import {ArrowRight, Clock, ExternalLink, Mail, MapPin, Phone} from 'lucide-react';
import {CTASection} from '../components/CTASection';
import {GalleryGrid} from '../components/GalleryGrid';
import {Hero} from '../components/Hero';
import {PageMeta} from '../components/PageMeta';
import {Reveal} from '../components/Reveal';
import {ServiceCard} from '../components/ServiceCard';
import {TrustSection} from '../components/TrustSection';
import {WorkshopImage} from '../components/WorkshopImage';
import {
  BUSINESS_INFO,
  GALLERY_PHOTOS,
  IMAGES,
  SERVICES,
  WHY_CHOOSE_US,
} from '../data/business';

export function HomePage() {
  const homeGallery = GALLERY_PHOTOS.slice(0, 5);

  return (
    <>
      <PageMeta
        title="Art's Automotive | Vancouver Auto Repair & Diagnostics"
        description="Honest auto repair and maintenance in Vancouver for over 28 years. Domestic and import servicing, diagnostics, brakes, cooling systems, and Red Seal technicians."
      />

      <Hero />
      <TrustSection />

      {/* Featured Automotive Services — balanced 2+1 / 1+1+1 / 1+1+1 desktop grid */}
      <section className="border-b border-white/[0.08] bg-[#0B0C0E] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-orange-400">Workshop Services</p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
                  Complete Automotive Repair &amp; Diagnostics
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-400">
                  Comprehensive servicing for domestic and import vehicles—from computer and OBD
                  diagnostics to brakes, cooling systems, tune-ups, and preventative maintenance.
                </p>
              </div>

              <Link
                to="/services"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#14161B] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-500/60 hover:text-orange-400 active:scale-[0.98] whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <span>Detailed Service Guide</span>
                <ArrowRight
                  className="h-4 w-4 text-orange-400 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                featuredSpan={index === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Art's Automotive Preview */}
      <section className="border-b border-white/[0.08] bg-[#101215] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-6">
              <div className="group h-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#16181D]">
                <WorkshopImage
                  src={IMAGES.aboutTech}
                  alt="Government Certified Red Seal automotive technician checking engine diagnostics on a digital tablet"
                  className="h-72 w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-96 lg:h-full"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-orange-400">About Art&apos;s Automotive</p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
                Trusted Neighborhood Care for Over 28 Years
              </h2>

              <p className="mt-5 text-base leading-relaxed text-zinc-300">
                Situated at <span className="font-medium text-white">675 Clark Drive</span> in
                Vancouver, Art&apos;s Automotive has spent over 28 years helping local motorists
                keep their domestic and import vehicles running safely and dependably.
              </p>
              <p className="mt-4 text-base leading-relaxed text-zinc-300">
                Our workshop brings together experienced{' '}
                <span className="font-medium text-white">
                  Government Certified Red Seal Technicians
                </span>{' '}
                and modern OBD computer diagnostics—giving drivers clear answers before mechanical
                repairs begin.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-orange-400 active:scale-[0.98] whitespace-nowrap"
                >
                  <span>Read About Our Shop</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/15 bg-[#16181D] px-5 py-2.5 font-mono text-sm font-semibold text-white tabular-nums transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-500/60 active:scale-[0.98]"
                >
                  <Phone
                    className="h-4 w-4 text-orange-400 transition-transform duration-150 group-hover:-rotate-6"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-b border-white/[0.08] bg-[#0B0C0E] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-orange-400">Why Choose Us</p>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
                Practical Craft, Certified Skill &amp; Honest Diagnostics
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
            {WHY_CHOOSE_US.map((item, index) => (
              <Reveal
                key={item.number}
                delay={index * 0.06}
                yOffset={14}
                className="bg-[#121419] p-7 transition-colors duration-200 hover:bg-[#161920] sm:p-9"
              >
                <span className="font-mono text-xs font-medium text-orange-400 tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Image Gallery Preview */}
      <section className="border-b border-white/[0.08] bg-[#101215] py-20 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-orange-400">Workshop Gallery</p>
                <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-white [text-wrap:balance] sm:text-4xl lg:text-5xl">
                  Inside the Service Bays
                </h2>
                <p className="mt-3 text-base leading-relaxed text-zinc-400">
                  Clean multi-bay lifts, diagnostic scanners, and precision tooling for everyday
                  maintenance and repair.
                </p>
              </div>

              <Link
                to="/gallery"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#14161B] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-500/60 hover:text-orange-400 active:scale-[0.98] whitespace-nowrap shrink-0 self-start sm:self-auto"
              >
                <span>View Full Gallery</span>
                <ArrowRight
                  className="h-4 w-4 text-orange-400 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12">
            <GalleryGrid photos={homeGallery} compactHomeGrid />
          </div>
        </div>
      </section>

      {/* Appointment Enquiry CTA */}
      <CTASection
        title="Ready to Schedule Your Next Service?"
        description="Call our Clark Drive service desk directly during weekday hours or submit a demonstration enquiry online."
      />

      {/* Contact Information Overview */}
      <section className="bg-[#0B0C0E] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-orange-400">Location &amp; Hours</p>
                <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Visit Us on Clark Drive
                </h2>
              </div>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-orange-400 transition-colors hover:text-orange-300"
              >
                <span>Open Contact &amp; Enquiry Form</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <Reveal delay={0} yOffset={14} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-xl border border-white/[0.08] bg-[#14161B] p-6 transition-colors duration-200 hover:border-orange-500/40">
                <div>
                  <MapPin className="h-5 w-5 text-orange-400" aria-hidden="true" />
                  <h3 className="font-display mt-4 text-xl font-bold text-white">Shop Address</h3>
                  <p className="mt-1.5 text-sm font-medium text-zinc-200">
                    {BUSINESS_INFO.streetAddress}
                  </p>
                  <p className="text-sm text-zinc-400">{BUSINESS_INFO.cityPostalRegion}</p>
                </div>
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-orange-400 transition-colors hover:text-orange-300"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.07} yOffset={14} className="h-full">
              <div className="h-full rounded-xl border border-white/[0.08] bg-[#14161B] p-6 transition-colors duration-200 hover:border-orange-500/40">
                <Phone className="h-5 w-5 text-orange-400" aria-hidden="true" />
                <h3 className="font-display mt-4 text-xl font-bold text-white">Phone &amp; Email</h3>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="mt-1.5 block font-mono text-base font-semibold text-white tabular-nums transition-colors hover:text-orange-400"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-orange-400"
                >
                  <Mail className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.14} yOffset={14} className="h-full">
              <div className="h-full rounded-xl border border-white/[0.08] bg-[#14161B] p-6 transition-colors duration-200 hover:border-orange-500/40">
                <Clock className="h-5 w-5 text-orange-400" aria-hidden="true" />
                <h3 className="font-display mt-4 text-xl font-bold text-white">Business Hours</h3>
                <dl className="mt-2 space-y-1.5 text-sm">
                  {BUSINESS_INFO.hours.map((entry) => (
                    <div key={entry.days} className="flex justify-between gap-4">
                      <dt className="text-zinc-400">{entry.days}</dt>
                      <dd className="font-mono text-zinc-200 tabular-nums">{entry.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
