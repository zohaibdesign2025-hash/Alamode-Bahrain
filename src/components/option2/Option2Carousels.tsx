import { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import type { ProductItem } from '../../data/homepageData';

interface Option2CarouselProps {
  id: string;
  heading: string;
  ctaLabel: string;
  products: ProductItem[];
  showFullDetails?: boolean;
  onSelectProduct: (product: ProductItem) => void;
  onViewAll: () => void;
}

export function Option2ProductCarousel({
  id,
  heading,
  ctaLabel,
  products,
  showFullDetails = true,
  onSelectProduct,
  onViewAll,
}: Option2CarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollNext = () => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.clientWidth * 0.72;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: step, behavior: 'smooth' });
    }
  };

  return (
    <section id={id} className="w-full bg-white">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
          {/* Watch Pages Left Split Rail with exact A La Mode Heading & CTA */}
          <div className="w-full shrink-0 lg:w-[275px]">
            <h2 className="text-[22px] font-semibold uppercase leading-[1.2] tracking-[0.02em] text-[#1C1C1C] sm:text-[24px]">
              {heading}
            </h2>
            <button
              type="button"
              onClick={onViewAll}
              className="mt-5 inline-flex h-[40px] w-[225px] items-center justify-center rounded-[3px] bg-[#000000] px-4 text-[10.5px] font-semibold uppercase tracking-[0.11em] text-white transition-colors hover:bg-[#222222]"
            >
              {ctaLabel} &rarr;
            </button>
          </div>

          {/* Right Scrollable 4-Card Track + Square Dark Arrow Button */}
          <div className="relative min-w-0 flex-1">
            <div
              ref={trackRef}
              className="no-scrollbar flex gap-4 overflow-x-auto scroll-smooth pr-2 sm:gap-5"
            >
              {products.map((product, idx) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="group relative w-[46%] shrink-0 text-center sm:w-[31%] lg:w-[calc(25%-15px)]"
                >
                  {product.badge && (
                    <span className="absolute left-2 top-2 z-10 bg-[#1C1C1C] px-2 py-0.5 text-[9px] font-semibold tracking-[0.08em] text-white">
                      {product.badge}
                    </span>
                  )}

                  <AnimatedImage
                    src={product.image}
                    alt={`${product.brand} ${product.name}`}
                    isCutout={product.isStudioCutout}
                    delay={Math.min(idx * 0.05, 0.25)}
                    containerClassName="aspect-[305/360] w-full bg-white border border-[#F0F0F0]"
                    className={
                      product.isStudioCutout
                        ? 'object-contain p-3'
                        : 'object-cover'
                    }
                  />

                  <p className="mt-3 text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#1C1C1C]">
                    {product.brand}
                  </p>
                  {showFullDetails && (
                    <>
                      <p className="font-editorial mt-0.5 line-clamp-1 text-[13.5px] leading-[1.35] text-[#4A4A4A]">
                        {product.name}
                      </p>
                      <p className="mt-1 text-[11px] font-semibold text-[#1C1C1C] tabular-nums">
                        {product.priceBHD}{' '}
                        {product.originalPriceBHD && (
                          <span className="ml-1 text-[10px] font-normal text-[#8A8A8A] line-through">
                            {product.originalPriceBHD}
                          </span>
                        )}
                      </p>
                    </>
                  )}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={scrollNext}
              aria-label={`Next items in ${heading}`}
              className="absolute right-0 top-[40%] z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center bg-[#000000] text-white transition-colors hover:bg-[#222222]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="mt-12 border-b border-[#E6E6E6]" />
      </div>
    </section>
  );
}
