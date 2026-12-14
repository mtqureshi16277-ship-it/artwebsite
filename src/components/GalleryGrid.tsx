import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import type {GalleryPhoto} from '../data/business';
import {WorkshopImage} from './WorkshopImage';

interface GalleryGridProps {
  photos: GalleryPhoto[];
  compactHomeGrid?: boolean;
}

export function GalleryGrid({photos, compactHomeGrid = false}: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, photos.length]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <>
      <div
        className={`grid grid-cols-1 gap-5 ${
          compactHomeGrid ? 'md:grid-cols-6' : 'sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {photos.map((photo, index) => {
          const spanClass = compactHomeGrid
            ? index === 0
              ? 'md:col-span-4'
              : index === 1
                ? 'md:col-span-2'
                : index === 4
                  ? 'md:col-span-6 lg:col-span-2'
                  : 'md:col-span-3 lg:col-span-2'
            : '';

          return (
            <motion.button
              key={photo.id}
              type="button"
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.1}}
              transition={{
                duration: 0.4,
                delay: Math.min(index * 0.05, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => setSelectedIndex(index)}
              className={`group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#16181D] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-500/50 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${spanClass}`}
            >
              <div className="relative h-64 w-full overflow-hidden sm:h-72">
                <WorkshopImage
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E]/90 via-[#0B0C0E]/20 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0B0C0E]/75 text-zinc-200 opacity-85 transition-all duration-200 group-hover:scale-105 group-hover:border-orange-500/50 group-hover:text-orange-400 md:opacity-0 md:group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                <p className="text-sm font-medium text-zinc-200 transition-colors duration-150 group-hover:text-white">
                  {photo.caption}
                </p>
                <span className="font-mono text-xs text-zinc-500 tabular-nums transition-colors duration-150 group-hover:text-orange-400 shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Animated Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && selectedIndex !== null && (
          <motion.div
            key="gallery-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2, ease: 'easeOut'}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              key="gallery-lightbox-card"
              initial={{opacity: 0, scale: 0.96, y: 10}}
              animate={{opacity: 1, scale: 1, y: 0}}
              exit={{opacity: 0, scale: 0.96, y: 8}}
              transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
              className="relative w-full max-w-4xl overflow-hidden rounded-xl border border-white/15 bg-[#121419]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
                <p className="text-sm font-medium text-zinc-200">{activePhoto.caption}</p>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close gallery preview"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-all duration-150 hover:bg-white/[0.08] hover:text-white active:scale-[0.95] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative bg-[#0B0C0E]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    exit={{opacity: 0}}
                    transition={{duration: 0.18}}
                  >
                    <WorkshopImage
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      className="max-h-[70vh] w-full object-contain"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-3">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#181B22] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-all duration-150 hover:border-orange-500/50 hover:text-white active:scale-[0.97]"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <span className="font-mono text-xs text-zinc-400 tabular-nums" aria-live="polite">
                  {selectedIndex + 1} / {photos.length}
                </span>

                <button
                  type="button"
                  onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/10 bg-[#181B22] px-3.5 py-2 text-xs font-medium text-zinc-200 transition-all duration-150 hover:border-orange-500/50 hover:text-white active:scale-[0.97]"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
