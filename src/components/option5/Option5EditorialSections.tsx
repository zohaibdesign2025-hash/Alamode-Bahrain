import { useState } from 'react';
import { ArrowUpRight, Headphones, Lock, ThumbsUp, Truck } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import BrandMarqueeSlider from '../BrandMarqueeSlider';
import {
  STORES_INTRO,
  TRADITIONAL_CATEGORY_CONTENT,
  WATCHES_CATEGORY_CONTENT,
} from '../../data/homepageData';

interface Option5EditorialSectionsProps {
  onOpenCatalog: () => void;
}

const TRUST_CARDS = [
  {
    index: '01',
    title: 'Free Shipping',
    detail: 'Complimentary tracked delivery across Bahrain and GCC orders.',
    icon: Truck,
  },
  {
    index: '02',
    title: 'Secure Checkout',
    detail: 'Protected multi-currency payments via Benefit, Apple Pay, Mada & Visa.',
    icon: Lock,
  },
  {
    index: '03',
    title: 'Concierge Service',
    detail: 'Direct styling, sizing, and warranty assistance across 8 outlets.',
    icon: Headphones,
  },
  {
    index: '04',
    title: 'Authorized Authenticity',
    detail: '100% official brand warranties on every watch, pen, and scent.',
    icon: ThumbsUp,
  },
];

const ATELIER_CHAPTERS = [
  {
    id: 'watches',
    index: '01',
    title: 'Swiss & Heritage Watches',
    summary: WATCHES_CATEGORY_CONTENT.description,
    heroImage: WATCHES_CATEGORY_CONTENT.mainImage,
    heroTitle: 'Precision Timekeeping',
    tiles: WATCHES_CATEGORY_CONTENT.subImages.map((item) => ({
      id: item.id,
      title: item.brand,
      subtitle: item.title,
      image: item.image,
    })),
  },
  {
    id: 'fragrances',
    index: '02',
    title: 'Haute Parfumerie & Coffrets',
    summary:
      'Explore signature Eau de Parfum compositions, amber-floral blends, and collector presentation gift sets crafted for memorable occasions.',
    heroImage: '/assets/aistudio/parfume-banner-oct26-1600x570_cec98bb8.jpg',
    heroTitle: 'Signature Scents',
    tiles: [
      {
        id: 'p-acquadi',
        title: 'Acqua Di Essence',
        subtitle: 'Crisp Citrus & Marine',
        image: '/assets/hires/perfume-acquadi.jpg',
      },
      {
        id: 'p-synthese',
        title: 'Synthèse Privée',
        subtitle: 'Woody Amber Accord',
        image: '/assets/hires/perfume-synthese.jpg',
      },
      {
        id: 'p-ventoris',
        title: 'Ventoris Gold',
        subtitle: 'Spiced Oud Reserve',
        image: '/assets/hires/perfume-ventoris.jpg',
      },
    ],
  },
  {
    id: 'traditional',
    index: '03',
    title: 'Traditional Wear & Wool House',
    summary: TRADITIONAL_CATEGORY_CONTENT.description,
    heroImage: TRADITIONAL_CATEGORY_CONTENT.mainImage,
    heroTitle: 'Master-Tailored Heritage',
    tiles: [
      {
        id: 't-textiles',
        title: 'International Textiles',
        subtitle: 'Fine Woven Suiting',
        image: TRADITIONAL_CATEGORY_CONTENT.subImages[1].image,
      },
      {
        id: 't-kids',
        title: 'Kids Traditional Wear',
        subtitle: 'Tailored by Master Hands',
        image: TRADITIONAL_CATEGORY_CONTENT.subImages[2].image,
      },
      {
        id: 't-shawls',
        title: 'Shawls, Shmagh & Gtra',
        subtitle: 'Seasonal Wool & Cotton',
        image: TRADITIONAL_CATEGORY_CONTENT.subImages[3].image,
      },
    ],
  },
];

export default function Option5EditorialSections({
  onOpenCatalog,
}: Option5EditorialSectionsProps) {
  const [activeChapterId, setActiveChapterId] = useState('watches');
  const currentChapter =
    ATELIER_CHAPTERS.find((c) => c.id === activeChapterId) ?? ATELIER_CHAPTERS[0];

  return (
    <>
      {/* Section A: Warm Mist House Intro & 4 Architectural Service Cards */}
      <section
        id="o5-stores-intro"
        className="w-full bg-[#EFEEE9] py-16 text-[#0F0F0F] sm:py-24"
      >
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#57544D]">
              The A La Mode Standard
            </p>
            <h2 className="font-vonder-serif mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#0F0F0F]">
              Crafted without clutter. Curated for every milestone.
            </h2>
            <p className="mt-5 text-[15.5px] leading-[1.68] text-[#4A473F]">
              {STORES_INTRO.body}
            </p>
            <button
              type="button"
              onClick={onOpenCatalog}
              className="mt-7 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-[#000000] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[#222222]"
            >
              {STORES_INTRO.ctaLabel}
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {TRUST_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.index}
                  className="flex flex-col justify-between rounded-[20px] border border-[#0F0F0F]/8 bg-[#FFFFFF] p-6 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium text-[#6E6A61] tabular-nums">
                      {card.index}
                    </span>
                    <Icon
                      className="h-4 w-4 text-[#0F0F0F]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div className="mt-8">
                    <h3 className="font-vonder-serif text-[23px] font-normal leading-[1.2] text-[#0F0F0F]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[#57544D]">
                      {card.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section B: Dark Obsidian Contrast Band — Interactive Atelier Chapters */}
      <section
        id="o5-atelier"
        className="w-full bg-[#141413] py-16 text-[#E0DCCF] sm:py-24"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Interactive Chapter Selector */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#A8A295]">
                Departments &amp; Craftsmanship
              </p>
              <h2 className="font-vonder-serif mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#EFEEE9]">
                Three distinct worlds under one roof.
              </h2>

              <div className="mt-8 divide-y divide-[#E0DCCF]/12 border-y border-[#E0DCCF]/12">
                {ATELIER_CHAPTERS.map((chapter) => {
                  const isActive = chapter.id === currentChapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => setActiveChapterId(chapter.id)}
                      className="group w-full py-5 text-left transition-colors"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span
                          className={`font-vonder-serif text-[24px] font-normal transition-colors sm:text-[26px] ${
                            isActive
                              ? 'text-[#FFFFFF]'
                              : 'text-[#9E988A] group-hover:text-[#E0DCCF]'
                          }`}
                        >
                          {chapter.index}. {chapter.title}
                        </span>
                        <span
                          className={`text-[12px] transition-opacity ${
                            isActive
                              ? 'text-[#EFEEE9] opacity-100'
                              : 'opacity-0 group-hover:opacity-60'
                          }`}
                        >
                          Active
                        </span>
                      </div>
                      {isActive && (
                        <p className="mt-3 text-[14.5px] leading-[1.6] text-[#C8C2B4]">
                          {chapter.summary}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onOpenCatalog}
                className="mt-8 inline-flex h-11 items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-[#000000] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[#222222]"
              >
                Explore {currentChapter.title}
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Right Visual Showcase + 3 Sub-Collection Tiles */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-[#E0DCCF]/12 bg-[#1D1D1B]">
                <AnimatedImage
                  key={currentChapter.id}
                  src={currentChapter.heroImage}
                  alt={currentChapter.title}
                  ambientDrift
                  alwaysVisible
                  containerClassName="h-full w-full"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <p className="text-[12px] text-[#D7D2C5] tabular-nums">
                    Chapter {currentChapter.index}
                  </p>
                  <p className="font-vonder-serif mt-1 text-[26px] font-normal text-white sm:text-[32px]">
                    {currentChapter.heroTitle}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {currentChapter.tiles.map((tile) => (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={onOpenCatalog}
                    className="group overflow-hidden rounded-[16px] border border-[#E0DCCF]/12 bg-[#1C1C1A] text-left transition-colors hover:border-[#E0DCCF]/35"
                  >
                    <AnimatedImage
                      src={tile.image}
                      alt={tile.title}
                      alwaysVisible
                      containerClassName="aspect-[4/3] w-full bg-[#242421]"
                      className="object-cover"
                    />
                    <div className="p-4">
                      <p className="text-[12px] text-[#A8A295]">{tile.subtitle}</p>
                      <p className="font-vonder-serif mt-0.5 text-[18px] text-[#EFEEE9] group-hover:text-white">
                        {tile.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section C: Warm Mist Authorized International Maisons */}
      <section
        id="o5-brands"
        className="w-full border-b border-[#0F0F0F]/10 bg-[#EFEEE9] py-16 text-[#0F0F0F] sm:py-20"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] font-medium text-[#57544D]">
                Official Retail Partner
              </p>
              <h2 className="font-vonder-serif mt-2 text-[clamp(2rem,3.4vw,2.9rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#0F0F0F]">
                Authorized International Maisons
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenCatalog}
              className="inline-flex h-10 shrink-0 items-center gap-1.5 self-start whitespace-nowrap rounded-full bg-[#000000] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#222222] sm:self-auto"
            >
              Explore Brands
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <BrandMarqueeSlider variant="option5" onSelectBrand={onOpenCatalog} />
        </div>
      </section>
    </>
  );
}
