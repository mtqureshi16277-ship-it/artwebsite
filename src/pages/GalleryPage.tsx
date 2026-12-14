import {useState} from 'react';
import {CTASection} from '../components/CTASection';
import {GalleryGrid} from '../components/GalleryGrid';
import {PageHeader} from '../components/PageHeader';
import {PageMeta} from '../components/PageMeta';
import {Reveal} from '../components/Reveal';
import {GALLERY_PHOTOS, IMAGES, type GalleryCategory} from '../data/business';

const FILTER_TABS: {id: GalleryCategory; label: string}[] = [
  {id: 'all', label: 'All Photos'},
  {id: 'workshop', label: 'Service Bays & Facility'},
  {id: 'diagnostics', label: 'Diagnostics & Electrical'},
  {id: 'servicing', label: 'Mechanical & Maintenance'},
];

export function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>('all');

  const filteredPhotos =
    category === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === category);

  return (
    <>
      <PageMeta
        title="Workshop Gallery | Art's Automotive — Vancouver, BC"
        description="View automotive workshop photography, vehicle servicing, diagnostic equipment, and mechanical repair scenes representing the Art's Automotive service experience."
      />

      <PageHeader
        kicker="Workshop Gallery"
        title="Inside the Bays, Lifts & Diagnostic Bench"
        description="Representative automotive photography showcasing clean service bays, OBD diagnostic testing, brake inspections, cooling checks, and routine maintenance."
        currentPage="Gallery"
        backgroundImage={IMAGES.heroBay}
        backgroundAlt="Clean dark charcoal automotive workshop bay"
      />

      <section className="border-b border-white/[0.08] bg-[#0B0C0E] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div
                role="tablist"
                aria-label="Filter workshop photography"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#16181D] p-1 self-start"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = category === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCategory(tab.id)}
                      className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-all duration-150 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 whitespace-nowrap ${
                        isActive
                          ? 'bg-orange-500 text-zinc-950 font-semibold'
                          : 'text-zinc-300 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-zinc-500">
                Showing {filteredPhotos.length} of {GALLERY_PHOTOS.length} photographs · Click any
                image to enlarge
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <GalleryGrid photos={filteredPhotos} />
          </div>
        </div>
      </section>

      <CTASection
        title="Book an Inspection or Maintenance Visit"
        description="Call 604-879-8555 during weekday shop hours or send an enquiry on our Contact page."
      />
    </>
  );
}
