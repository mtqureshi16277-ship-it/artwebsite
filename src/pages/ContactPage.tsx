import {useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {Check, Clock, Copy, ExternalLink, Mail, MapPin, Phone} from 'lucide-react';
import {ContactForm} from '../components/ContactForm';
import {PageHeader} from '../components/PageHeader';
import {PageMeta} from '../components/PageMeta';
import {Reveal} from '../components/Reveal';
import {BUSINESS_INFO, IMAGES} from '../data/business';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';
  const [copiedAddress, setCopiedAddress] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_INFO.fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact & Hours | Art's Automotive — 675 Clark Drive, Vancouver"
        description="Contact Art's Automotive at 675 Clark Drive, Vancouver, BC V5L 3H9. Call 604-879-8555 or email art@artsauto.ca. Open Monday–Friday, 8:30 AM – 5:30 PM."
      />

      <PageHeader
        kicker="Contact Us"
        title="Visit or Reach Art's Automotive"
        description="Located at 675 Clark Drive in Vancouver, BC. Call us directly during weekday hours or test the demonstration enquiry form below."
        currentPage="Contact"
        backgroundImage={IMAGES.workshopExterior}
        backgroundAlt="Art's Automotive neighborhood workshop location context"
      />

      <section className="bg-[#0B0C0E] py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Business Contact Card & Hours */}
            <Reveal className="space-y-6 lg:col-span-5">
              <div className="rounded-xl border border-white/[0.08] bg-[#14161B] p-6 sm:p-7">
                <p className="text-xs font-medium text-orange-400">Business Details</p>
                <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
                  {BUSINESS_INFO.name}
                </h2>
                <p className="mt-1 text-xs text-zinc-400">{BUSINESS_INFO.certification}</p>

                <div className="mt-6 space-y-6 border-t border-white/[0.08] pt-6">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#1B1E25] text-orange-400">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-zinc-400">Address</p>
                      <p className="mt-1 text-base font-semibold text-white">
                        {BUSINESS_INFO.streetAddress}
                      </p>
                      <p className="text-sm text-zinc-300">{BUSINESS_INFO.cityPostalRegion}</p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-3">
                        <a
                          href={BUSINESS_INFO.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-400 transition-colors hover:text-orange-300"
                        >
                          <span>Directions in Google Maps</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyAddress}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-all duration-150 hover:text-white active:scale-[0.97]"
                        >
                          {copiedAddress ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy address</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4 border-t border-white/[0.06] pt-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#1B1E25] text-orange-400">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-400">Phone</p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-1 inline-block font-mono text-lg font-semibold text-white tabular-nums transition-colors hover:text-orange-400"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4 border-t border-white/[0.06] pt-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#1B1E25] text-orange-400">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-zinc-400">Email</p>
                      <a
                        href={BUSINESS_INFO.emailHref}
                        className="mt-1 inline-block text-base font-semibold text-white transition-colors hover:text-orange-400"
                      >
                        {BUSINESS_INFO.email}
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-4 border-t border-white/[0.06] pt-6">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-[#1B1E25] text-orange-400">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-zinc-400">Business Hours</p>
                      <dl className="mt-2 space-y-1.5 text-sm">
                        {BUSINESS_INFO.hours.map((entry) => (
                          <div key={entry.days} className="flex justify-between gap-4">
                            <dt className="text-zinc-300">{entry.days}</dt>
                            <dd className="font-mono font-medium text-white tabular-nums">
                              {entry.time}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Demonstration Enquiry Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <ContactForm initialVehicleOrServiceNote={initialService} />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
