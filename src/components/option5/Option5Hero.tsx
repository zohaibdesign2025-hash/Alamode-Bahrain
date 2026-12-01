import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import { OPTION1_HERO_SLIDES } from '../../data/homepageData';

interface Option5HeroProps {
  onExploreCollection: () => void;
  onOpenCatalog: () => void;
}

const HERO_CHAPTERS = [
  {
    index: '01',
    label: 'Campaign Film',
    caption: 'A La Mode — Seasonal Curated Signatures',
    slide: OPTION1_HERO_SLIDES[0],
  },
  {
    index: '02',
    label: 'Bahrain Flagship',
    caption: 'Eight Authorized Boutiques Across the Kingdom',
    slide: OPTION1_HERO_SLIDES[1],
  },
  {
    index: '03',
    label: 'Haute Parfumerie',
    caption: 'Collector Coffrets & Signature Scents',
    slide: OPTION1_HERO_SLIDES[2],
  },
  {
    index: '04',
    label: 'Wool House Atelier',
    caption: 'Master-Tailored Textiles, Shmagh & Gtra',
    slide: OPTION1_HERO_SLIDES[3],
  },
];

export default function Option5Hero({
  onExploreCollection,
  onOpenCatalog,
}: Option5HeroProps) {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const activeChapter = HERO_CHAPTERS[activeChapterIdx];

  return (
    <section
      id="o5-top"
      className="w-full bg-[#E0DCCF] pb-16 pt-24 text-[#0F0F0F] sm:pb-24 sm:pt-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        {/* Centered Monumental Vonder-Inspired Editorial Lockup */}
        <div className="mx-auto max-w-[820px] text-center">
          <p className="text-[13px] font-medium text-[#57544D]">
            Bahrain &amp; GCC · Eight Authorized Boutiques
          </p>

          <h1 className="font-vonder-serif mt-4 text-[clamp(2.5rem,5.2vw,4.5rem)] font-normal leading-[1.06] tracking-[-0.025em] text-[#0F0F0F]">
            The world makes noise. A La Mode keeps what endures.
          </h1>

          <p className="mx-auto mt-5 max-w-[580px] text-[16px] leading-[1.6] text-[#4A473F] sm:text-[17px]">
            Authorized Swiss timepieces, fine leather accessories, haute parfumerie, and
            bespoke Gulf tailoring—curated for every milestone.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onExploreCollection}
              className="inline-flex h-12 items-center gap-2 whitespace-nowrap rounded-full bg-[#000000] px-7 text-[14px] font-medium text-white transition-colors hover:bg-[#222222]"
            >
              Explore Collection
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex h-12 items-center whitespace-nowrap rounded-full border border-[#000000] bg-transparent px-7 text-[14px] font-medium text-[#000000] transition-colors hover:bg-[#000000] hover:text-white"
            >
              Browse Full Catalog
            </button>
          </div>
        </div>

        {/* Architectural Rounded Media Viewport */}
        <div className="mt-12 sm:mt-14">
          <div className="relative aspect-[16/9] max-h-[560px] w-full overflow-hidden rounded-[22px] border border-[#0F0F0F]/10 bg-[#141413] shadow-[0_24px_60px_rgba(15,15,15,0.10)]">
            {activeChapter.slide.mediaType === 'video' ? (
              <video
                key={activeChapter.slide.id}
                src={activeChapter.slide.mediaSrc}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            ) : (
              <AnimatedImage
                key={activeChapter.slide.id}
                src={activeChapter.slide.mediaSrc}
                alt={activeChapter.caption}
                ambientDrift
                alwaysVisible
                containerClassName="h-full w-full"
                className="object-cover"
              />
            )}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F0F0F]/75 via-[#0F0F0F]/15 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-6 text-[#EFEEE9] sm:flex-row sm:items-end sm:p-9">
              <div>
                <p className="text-[12px] font-medium text-[#E0DCCF]/85 tabular-nums">
                  {activeChapter.index} · {activeChapter.label}
                </p>
                <p className="font-vonder-serif mt-1 text-[24px] font-normal leading-[1.15] text-white sm:text-[32px]">
                  {activeChapter.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={onExploreCollection}
                className="inline-flex h-10 shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-full border border-white/25 bg-[#000000] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#222222] sm:self-auto"
              >
                Shop Featured
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </button>
            </div>
          </div>

          {/* Interactive Chapter Selector Strip */}
          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {HERO_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeChapterIdx;
              return (
                <button
                  key={chapter.index}
                  type="button"
                  onClick={() => setActiveChapterIdx(idx)}
                  className={`flex items-center justify-between rounded-[14px] border px-4 py-3 text-left transition-all ${
                    isActive
                      ? 'border-[#0F0F0F] bg-[#EFEEE9] text-[#0F0F0F]'
                      : 'border-[#0F0F0F]/10 bg-[#EFEEE9]/45 text-[#57544D] hover:border-[#0F0F0F]/30 hover:bg-[#EFEEE9]'
                  }`}
                >
                  <span className="truncate text-[13px] font-medium">
                    {chapter.label}
                  </span>
                  <span className="ml-2 shrink-0 text-[12px] opacity-70 tabular-nums">
                    {chapter.index}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
