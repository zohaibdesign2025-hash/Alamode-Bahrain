import { useEffect, useState } from 'react';
import { Heart, Search, ShoppingBag, X } from 'lucide-react';
import AnimatedImage from '../AnimatedImage';
import { ALL_CATALOG_ITEMS, type ProductItem } from '../../data/homepageData';

interface Option5ProductModalProps {
  product: ProductItem | null;
  wishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (product: ProductItem) => void;
}

export function Option5ProductModal({
  product,
  wishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}: Option5ProductModalProps) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#0F0F0F]/55 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 grid w-full max-w-[820px] grid-cols-1 overflow-hidden rounded-[24px] border border-[#0F0F0F]/10 bg-[#EFEEE9] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product preview"
          className="absolute right-4 top-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0F0F0F]/10 bg-white/90 text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex aspect-square items-center justify-center bg-[#FFFFFF] p-8">
          <img
            src={product.image}
            alt={`${product.brand} ${product.name}`}
            className={`max-h-full max-w-full ${
              product.isStudioCutout
                ? 'object-contain mix-blend-multiply'
                : 'h-full w-full rounded-[14px] object-cover'
            }`}
          />
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-9">
          <div>
            <p className="text-[12px] font-medium text-[#57544D]">
              {product.brand} · {product.category}
            </p>
            <h3 className="font-vonder-serif mt-1.5 text-[28px] font-normal leading-[1.15] text-[#0F0F0F]">
              {product.name}
            </h3>
            <p className="mt-3 text-[17px] font-medium text-[#0F0F0F] tabular-nums">
              {product.priceBHD}
              {product.originalPriceBHD && (
                <span className="ml-2 text-[13.5px] font-normal text-[#7A756A] line-through">
                  {product.originalPriceBHD}
                </span>
              )}
            </p>
            <p className="mt-4 text-[14.5px] leading-[1.65] text-[#4A473F]">
              {product.description}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#0F0F0F]/10 pt-4 text-[12.5px] text-[#57544D]">
              {product.specs.map((spec) => (
                <li key={spec}>· {spec}</li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex gap-3">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product);
                onClose();
              }}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#000000] px-5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#222222]"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
              Add to Bag
            </button>
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label="Toggle saved piece"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                wishlisted
                  ? 'border-[#000000] bg-[#000000] text-white'
                  : 'border-[#000000]/20 bg-white text-[#000000] hover:border-[#000000]'
              }`}
            >
              <Heart
                className="h-4 w-4"
                strokeWidth={1.6}
                fill={wishlisted ? 'currentColor' : 'none'}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface Option5CatalogModalProps {
  open: boolean;
  initialMode: 'all' | 'search' | 'wishlist';
  initialQuery?: string;
  initialCategory?: string;
  wishlistIds: string[];
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function Option5CatalogModal({
  open,
  initialMode,
  initialQuery = '',
  initialCategory = 'All',
  wishlistIds,
  onClose,
  onSelectProduct,
}: Option5CatalogModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setActiveCategory(initialCategory);
    }
  }, [open, initialQuery, initialCategory]);

  if (!open) return null;

  const categories = ['All', 'Watches', 'Fragrances', 'Accessories'];

  const filtered = ALL_CATALOG_ITEMS.filter((item) => {
    if (initialMode === 'wishlist' && !wishlistIds.includes(item.id)) return false;
    if (activeCategory !== 'All' && item.category !== activeCategory) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      item.brand.toLowerCase().includes(q) ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:py-10">
      <div
        className="fixed inset-0 bg-[#0F0F0F]/55 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-[1080px] rounded-[24px] border border-[#0F0F0F]/10 bg-[#EFEEE9] p-6 shadow-2xl sm:p-8">
        <div className="flex items-center justify-between border-b border-[#0F0F0F]/10 pb-4">
          <h3 className="font-vonder-serif text-[26px] font-normal text-[#0F0F0F]">
            {initialMode === 'wishlist'
              ? 'Saved Pieces'
              : initialMode === 'search'
                ? 'Search A La Mode'
                : 'Complete Catalog'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close catalog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-white text-[#0F0F0F] hover:border-[#0F0F0F]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6A61]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Aigner, Roberto Cavalli, Rabanne..."
              className="h-11 w-full rounded-full border border-[#0F0F0F]/15 bg-white pl-10 pr-4 text-[13.5px] text-[#0F0F0F] focus:border-[#0F0F0F] focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-[#000000] text-white'
                    : 'border border-[#000000]/15 bg-white text-[#4A473F] hover:border-[#000000]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-14 text-center text-[15px] text-[#57544D]">
            No matching products found.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProduct(item);
                }}
                className="group overflow-hidden rounded-[16px] border border-[#0F0F0F]/8 bg-white p-3 text-left transition-transform hover:-translate-y-0.5"
              >
                <AnimatedImage
                  src={item.image}
                  alt={item.name}
                  isCutout={item.isStudioCutout}
                  containerClassName="aspect-[305/340] w-full rounded-[12px] bg-[#EFEEE9]/50"
                  className={
                    item.isStudioCutout
                      ? 'object-contain p-4 mix-blend-multiply'
                      : 'object-cover'
                  }
                />
                <p className="mt-3 text-[11.5px] text-[#6E6A61]">{item.brand}</p>
                <p className="mt-0.5 line-clamp-1 text-[13.5px] font-semibold text-[#0F0F0F]">
                  {item.name}
                </p>
                <p className="mt-1 text-[13px] font-medium text-[#0F0F0F] tabular-nums">
                  {item.priceBHD}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
