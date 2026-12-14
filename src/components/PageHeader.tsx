import {Link} from 'react-router-dom';
import {motion} from 'motion/react';
import {ChevronRight} from 'lucide-react';
import {WorkshopImage} from './WorkshopImage';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  currentPage: string;
  backgroundImage?: string;
  backgroundAlt?: string;
}

export function PageHeader({
  kicker,
  title,
  description,
  currentPage,
  backgroundImage,
  backgroundAlt,
}: PageHeaderProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/[0.08] bg-[#101215] py-16 sm:py-20">
      {backgroundImage && (
        <motion.div
          initial={{scale: 1.05, opacity: 0}}
          animate={{scale: 1, opacity: 1}}
          transition={{duration: 0.9, ease: [0.16, 1, 0.3, 1]}}
          className="absolute inset-0 -z-10"
        >
          <WorkshopImage
            src={backgroundImage}
            alt={backgroundAlt || title}
            loading="eager"
            className="h-full w-full object-cover object-center opacity-25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B0C0E] via-[#0B0C0E]/90 to-[#0B0C0E]/75"
          />
        </motion.div>
      )}

      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <motion.nav
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-1.5 text-xs text-zinc-400"
        >
          <Link to="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-zinc-600" aria-hidden="true" />
          <span className="font-medium text-orange-400">{currentPage}</span>
        </motion.nav>

        <motion.p
          initial={{opacity: 0, y: 12}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.38, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
          className="text-sm font-medium text-orange-400"
        >
          {kicker}
        </motion.p>

        <motion.h1
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
          className="font-display mt-2 max-w-3xl font-bold tracking-tight text-white [text-wrap:balance]"
          style={{fontSize: 'clamp(2.25rem, 4.2vw, 3.75rem)', lineHeight: 1.06}}
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{opacity: 0, y: 14}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
          className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
