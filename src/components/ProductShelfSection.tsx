import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AnimatedImage from './AnimatedImage';
import type { ProductItem } from '../data/homepageData';

interface ProductShelfSectionProps {
  id: string;
  heading: string;
  products: ProductItem[];
  onSelectProduct: (product: ProductItem) => void;
  onViewAll: () => void;
}

export default function ProductShelfSection({
  id,
  heading,
  products,
  onSelectProduct,
  onViewAll,
}: ProductShelfSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.65, behavior: 'smooth' });
  };

  return (
    <section id={id} className="w-full bg-[#FCFCF9]">
      <div className="mx-auto max-w-[1360px] px-5 py-12 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-[24px] font-normal tracking-[0.04em] text-[#1D1D1B] sm:text-[26px]">
            {heading}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label={`Previous ${heading}`}
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#DFDDD5] bg-white text-[#1D1D1B] hover:bg-[#F2F1EC]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label={`Next ${heading}`}
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#DFDDD5] bg-white text-[#1D1D1B] hover:bg-[#F2F1EC]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-7 flex gap-5 overflow-x-auto scroll-smooth"
        >
          {products.map((product, index) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              className="group relative w-[47%] shrink-0 text-center sm:w-[31%] lg:w-[calc(20%-16px)]"
            >
              {product.badge && (
                <span className="absolute left-2 top-2 z-10 bg-[#1D1D1B] px-2 py-0.5 text-[9.5px] font-semibold tracking-[0.08em] text-white">
                  {product.badge}
                </span>
              )}

              <AnimatedImage
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                isCutout
                delay={Math.min(index * 0.05, 0.25)}
                containerClassName="aspect-[305/392] w-full rounded-[2px] bg-white border border-[#EEECE5]"
                className="object-contain p-3"
              />

              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1D1D1B]">
                {product.brand}
              </p>
              <p className="mt-0.5 truncate text-[12px] text-[#5C5A55]">
                {product.name}
              </p>
              <p className="mt-1 text-[12px] font-medium text-[#1D1D1B] tabular-nums">
                {product.priceBHD}{' '}
                {product.originalPriceBHD && (
                  <span className="ml-1 text-[11px] text-[#8E8B82] line-through">
                    {product.originalPriceBHD}
                  </span>
                )}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex h-[40px] items-center justify-center rounded-[4px] bg-[#000000] px-8 text-[11.5px] font-medium tracking-[0.09em] text-white transition-colors hover:bg-[#222222]"
          >
            VIEW ALL PRODUCTS &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}
