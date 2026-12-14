import {Link} from 'react-router-dom';
import {motion} from 'motion/react';
import {ArrowLeft, Phone, Wrench} from 'lucide-react';
import {PageMeta} from '../components/PageMeta';
import {BUSINESS_INFO} from '../data/business';

export function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found | Art's Automotive"
        description="The requested page could not be found. Return to the Art's Automotive redesign concept homepage or browse our services."
      />

      <section className="flex min-h-[65vh] items-center bg-[#0B0C0E] py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="mx-auto max-w-xl rounded-xl border border-white/[0.08] bg-[#14161B] p-8 text-center sm:p-12"
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg border border-orange-500/30 bg-orange-500/10 text-orange-400">
              <Wrench className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="mt-6 font-mono text-sm font-medium text-orange-400 tabular-nums">
              Error 404
            </p>
            <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Page Not Found
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              The page you requested does not exist or may have been moved. Use the links below to
              return to our main pages or contact the shop directly.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-orange-400 active:scale-[0.98]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>

              <Link
                to="/services"
                className="inline-flex min-h-[46px] items-center rounded-lg border border-white/15 bg-[#1B1E25] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-500/60 active:scale-[0.98]"
              >
                Explore Services
              </Link>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-white/15 bg-[#1B1E25] px-5 py-2.5 font-mono text-sm font-semibold text-orange-400 tabular-nums transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-500/60 active:scale-[0.98]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
