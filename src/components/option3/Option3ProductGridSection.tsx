import { Heart } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import type { ProductItem } from '../../data/homepageData';

interface Option3ProductGridSectionProps {
  id: string;
  heading: string;
  ctaLabel: string;
  products: ProductItem[];
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onViewAll: () => void;
}

export default function Option3ProductGridSection({
  id,
  heading,
  ctaLabel,
  products,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
  onViewAll,
}: Option3ProductGridSectionProps) {
  return (
    <section id={id} className="w-full bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-8">
        {/* Farfetch Header Row: Left Title + Top-Right Bordered Action Button */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-[20px] font-normal tracking-[-0.01em] text-[#222222] sm:text-[22px]">
            {heading}
          </h2>
          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex h-9 items-center justify-center rounded-[4px] bg-[#000000] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#222222]"
          >
            {ctaLabel}
          </button>
        </div>

        {/* Farfetch 4-Column Neutral #F6F6F6 Product Cards with Top-Right Heart & Clean Left Metadata */}
        <div className="mt-5 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {products.map((product, idx) => {
            const wishlisted = wishlistIds.includes(product.id);
            return (
              <div key={product.id} className="group flex flex-col text-left">
                <div className="relative aspect-[305/375] w-full bg-[#F6F6F6]">
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      wishlisted ? 'Remove from saved pieces' : 'Save piece'
                    }
                    className="absolute right-2.5 top-2.5 z-10 flex h-8 w-8 items-center justify-center text-[#222222] transition-transform hover:scale-110"
                  >
                    <Heart
                      className="h-[17px] w-[17px]"
                      strokeWidth={1.6}
                      fill={wishlisted ? '#222222' : 'none'}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="block h-full w-full text-left"
                  >
                    <AnimatedImage
                      src={product.image}
                      alt={`${product.brand} ${product.name}`}
                      isCutout={product.isStudioCutout}
                      delay={Math.min(idx * 0.04, 0.25)}
                      containerClassName="h-full w-full bg-[#F6F6F6]"
                      className={
                        product.isStudioCutout
                          ? 'object-contain p-5 mix-blend-multiply'
                          : 'object-cover'
                      }
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="mt-3 text-left"
                >
                  <p className="text-[12px] text-[#757575]">
                    {product.badge ? product.badge : product.category}
                  </p>
                  <p className="mt-0.5 text-[14px] font-bold text-[#222222]">
                    {product.brand}
                  </p>
                  <p className="line-clamp-1 text-[14px] text-[#222222]">
                    {product.name}
                  </p>
                  <p className="mt-2 text-[14px] text-[#222222] tabular-nums">
                    {product.priceBHD}
                    {product.originalPriceBHD && (
                      <span className="ml-2 text-[12px] text-[#757575] line-through">
                        {product.originalPriceBHD}
                      </span>
                    )}
                  </p>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
