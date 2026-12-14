import {Link} from 'react-router-dom';
import {motion} from 'motion/react';
import {
  Activity,
  ArrowRight,
  BatteryCharging,
  Car,
  Cpu,
  Disc,
  Droplets,
  Sparkles,
  ThermometerSnowflake,
  Wrench,
} from 'lucide-react';
import type {ServiceDetail} from '../data/business';
import {WorkshopImage} from './WorkshopImage';

interface ServiceCardProps {
  service: ServiceDetail;
  featuredSpan?: boolean;
  index?: number;
}

function getServiceIcon(id: string) {
  switch (id) {
    case 'general-automotive-repair':
      return Wrench;
    case 'brake-and-exhaust-repair':
      return Disc;
    case 'cooling-system-repair':
      return ThermometerSnowflake;
    case 'computer-diagnostics':
      return Cpu;
    case 'battery-starter-and-alternator':
      return BatteryCharging;
    case 'oil-changes-and-maintenance':
      return Droplets;
    case 'tune-ups':
      return Sparkles;
    case 'check-engine-light-diagnostics':
      return Activity;
    default:
      return Car;
  }
}

export function ServiceCard({
  service,
  featuredSpan = false,
  index = 0,
}: ServiceCardProps) {
  const Icon = getServiceIcon(service.id);

  return (
    <motion.article
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.1}}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#14161B] transition-all duration-200 hover:-translate-y-1 hover:border-orange-500/50 hover:shadow-[0_14px_34px_-14px_rgba(249,115,22,0.22)] ${
        featuredSpan ? 'lg:col-span-2' : ''
      }`}
    >
      <div>
        {/* Service Thumbnail with Gentle Hover Zoom */}
        <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.06] bg-[#101215] sm:h-48">
          <WorkshopImage
            src={service.image}
            alt={service.imageAlt}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#14161B] via-[#14161B]/25 to-transparent"
          />
          <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-200">
              <span className="font-mono text-orange-400 tabular-nums">{service.number}</span>
              <span aria-hidden="true" className="text-zinc-500">
                ·
              </span>
              <span>{service.shortLabel}</span>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#0B0C0E]/85 text-orange-400 backdrop-blur-sm transition-all duration-200 group-hover:scale-105 group-hover:border-orange-500/60 group-hover:bg-orange-500/15">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="p-6 pb-2 sm:px-7 sm:pt-6">
          <h3 className="font-display text-2xl font-bold tracking-tight text-white transition-colors duration-150 group-hover:text-orange-400 sm:text-[1.65rem]">
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{service.summary}</p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-4 sm:px-7 sm:pb-7">
        <div className="border-t border-white/[0.06] pt-4">
          <Link
            to={`/services#${service.id}`}
            className="inline-flex min-h-[36px] items-center gap-2 text-sm font-semibold text-orange-400 transition-all duration-150 hover:text-orange-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm whitespace-nowrap"
          >
            <span>View service details</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
