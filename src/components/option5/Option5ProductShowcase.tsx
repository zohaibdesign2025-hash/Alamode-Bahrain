import { useState } from 'react';
import { ArrowUpRight, Heart } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import {
  ACCESSORIES_ITEMS,
  NEW_ARRIVALS,
  SPECIAL_OFFERS,
  type ProductItem,
} from '../../data/homepageData';

interface Option5ProductShowcaseProps {
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onOpenCatalog: () => void;
}

type CuratedFilter =
  | 'all'
  | 'new-arrivals'
  | 'special-offers'
  | 'watches'
  | 'fragrances'
  | 'accessories';

const FILTER_TABS: { id: CuratedFilter; label: string }[] = [
  { id: 'all', label: 'All Curated' },
  { id: 'new-arrivals', label: 'New Arrivals' },
  { id: 'special-offers', label: 'Special Offers' },
  { id: 'watches', label: 'Watches' },
  { id: 'fragrances', label: 'Fragrances' },
  { id: 'accessories', label: 'Aigner Accessories' },
];

export default function Option5ProductShowcase({
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onOpenCatalog,
}: Option5ProductShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<CuratedFilter>('all');
  const [expanded, setExpanded] = useState(false);

  const allCurated: ProductItem[] = [
    ...NEW_ARRIVALS,
    ...SPECIAL_OFFERS,
    ...ACCESSORIES_ITEMS.slice(1),
  ];

  const filteredProducts = allCurated.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'new-arrivals') {
      return NEW_ARRIVALS.some((p) => p.id === item.id);
    }
    if (activeFilter === 'special-offers') {
      return SPECIAL_OFFERS.some((p) => p.id === item.id);
    }
    if (activeFilter === 'watches') return item.category === 'Watches';
    if (activeFilter === 'fragrances') return item.category === 'Fragrances';
    if (activeFilter === 'accessories') return item.category === 'Accessories';
    return true;
  });

  const visibleProducts = expanded
    ? filteredProducts
    : filteredProducts.slice(0, 6);

  return (
    <section
      id="o5-curated"
      className="w-full bg-[#E0DCCF] py-16 text-[#0F0F0F] sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#0F0F0F]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[13px] font-medium text-[#57544D]">
              Seasonal Editions &amp; Signatures
            </p>
            <h2 className="font-vonder-serif mt-2 text-[clamp(2rem,3.6vw,3.1rem)] font-normal leading-[1.1] tracking-[-0.02em] text-[#0F0F0F]">
              Curated pieces for daily wear.
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenCatalog}
            className="inline-flex h-11 shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-full bg-[#000000] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#222222] lg:self-auto"
          >
            View All Catalog
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Interactive Category Filter Bar */}
        <div className="mt-7 flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const active = tab.id === activeFilter;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveFilter(tab.id);
                  setExpanded(false);
                }}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-[#000000] text-white'
                    : 'bg-[#EFEEE9]/75 text-[#4A473F] hover:bg-[#EFEEE9] hover:text-[#000000]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Clean 3-Column Vonder Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product, idx) => {
            const wishlisted = wishlistIds.includes(product.id);
            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-[20px] border border-[#0F0F0F]/8 bg-[#FFFFFF] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] w-full bg-[#EFEEE9]/55">
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={wishlisted ? 'Remove saved piece' : 'Save piece'}
                    className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0F0F0F]/10 bg-white/90 text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
                  >
                    <Heart
                      className="h-4 w-4"
                      strokeWidth={1.6}
                      fill={wishlisted ? '#0F0F0F' : 'none'}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block h-full w-full"
                  >
                    <AnimatedImage
                      src={product.image}
                      alt={`${product.brand} ${product.name}`}
                      isCutout={product.isStudioCutout}
                      delay={Math.min(idx * 0.04, 0.2)}
                      containerClassName="h-full w-full"
                      className={
                        product.isStudioCutout
                          ? 'object-contain p-7 mix-blend-multiply'
                          : 'object-cover'
                      }
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="flex flex-1 flex-col justify-between p-6 text-left"
                >
                  <div>
                    <div className="flex items-center gap-2 text-[12px] text-[#6E6A61]">
                      <span>{product.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span>{product.category}</span>
                      {product.badge && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#0F0F0F]">
                            {product.badge === 'SALE'
                              ? 'Special Offer'
                              : product.badge === 'OUT OF STOCK'
                                ? 'Sold Out'
                                : 'New'}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-1.5 text-[16px] font-semibold leading-[1.35] text-[#0F0F0F]">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between border-t border-[#0F0F0F]/8 pt-3.5">
                    <p className="text-[15px] font-medium text-[#0F0F0F] tabular-nums">
                      {product.priceBHD}
                      {product.originalPriceBHD && (
                        <span className="ml-2 text-[13px] font-normal text-[#858075] line-through">
                          {product.originalPriceBHD}
                        </span>
                      )}
                    </p>
                    <span className="text-[12.5px] font-medium text-[#4A473F] transition-colors group-hover:text-[#0F0F0F]">
                      Inspect →
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {filteredProducts.length > 6 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex h-11 items-center whitespace-nowrap rounded-full bg-[#000000] px-7 text-[13.5px] font-medium text-white transition-colors hover:bg-[#222222]"
            >
              {expanded
                ? 'Show Fewer Pieces'
                : `Show All ${filteredProducts.length} Pieces`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
