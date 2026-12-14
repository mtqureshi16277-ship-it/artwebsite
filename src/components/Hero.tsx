import {Link} from 'react-router-dom';
import {motion} from 'motion/react';
import {ArrowRight, Phone} from 'lucide-react';
import {BUSINESS_INFO, IMAGES} from '../data/business';
import {WorkshopImage} from './WorkshopImage';

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[580px] items-center overflow-hidden border-b border-white/[0.08] bg-[#0B0C0E] lg:min-h-[680px]">
      {/* Cinematic subtle background zoom + readability scrim */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          initial={{scale: 1.08, opacity: 0.35}}
          animate={{scale: 1, opacity: 0.58}}
          transition={{duration: 1.4, ease: [0.16, 1, 0.3, 1]}}
          className="h-full w-full"
        >
          <WorkshopImage
            src={IMAGES.heroBay}
            alt="Vehicle positioned on a hydraulic service lift inside a clean dark charcoal automotive workshop"
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E] via-[#0B0C0E]/82 to-[#0B0C0E]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-transparent to-[#0B0C0E]/60"
        />
      </div>

      <div className="mx-auto w-full max-w-[1200px] px-4 py-20 sm:px-6 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <motion.p
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.45, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
            className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-zinc-300"
          >
            <span className="text-orange-400">675 Clark Drive, Vancouver</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>Over 28 Years</span>
            <span aria-hidden="true" className="text-zinc-600">
              ·
            </span>
            <span>Government Certified Red Seal Technicians</span>
          </motion.p>

          <motion.h1
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
            className="font-display font-bold tracking-tight text-white [text-wrap:balance]"
            style={{fontSize: 'clamp(2.65rem, 5.2vw, 4.5rem)', lineHeight: 1.03}}
          >
            Honest Auto Repair.{' '}
            <span className="text-orange-500">Quality You Can Trust.</span>
          </motion.h1>

          <motion.p
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1]}}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            Keeping Vancouver drivers on the road with professional automotive care for over 28
            years.
          </motion.p>

          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1]}}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href={BUSINESS_INFO.phoneHref}
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all duration-150 hover:-translate-y-0.5 hover:bg-orange-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C0E] whitespace-nowrap shrink-0"
            >
              <Phone
                className="h-4 w-4 transition-transform duration-150 group-hover:-rotate-6"
                aria-hidden="true"
              />
              <span>Call Now</span>
            </a>

            <Link
              to="/services"
              className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#16181D]/85 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-500/70 hover:bg-[#1E2128] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 whitespace-nowrap shrink-0"
            >
              <span>Explore Services</span>
              <ArrowRight
                className="h-4 w-4 text-orange-400 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
