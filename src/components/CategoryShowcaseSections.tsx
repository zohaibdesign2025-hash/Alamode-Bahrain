import AnimatedImage from './AnimatedImage';
import BrandMarqueeSlider from './BrandMarqueeSlider';
import {
  ACCESSORIES_CATEGORY_CONTENT,
  ACCESSORIES_ITEMS,
  TRADITIONAL_CATEGORY_CONTENT,
  WATCHES_CATEGORY_CONTENT,
  type ProductItem,
} from '../data/homepageData';

interface CategoryShowcaseProps {
  onSelectProduct: (product: ProductItem) => void;
  onViewAll: () => void;
}

export default function CategoryShowcaseSections({
  onSelectProduct,
  onViewAll,
}: CategoryShowcaseProps) {
  return (
    <>
      {/* 1. WATCHES Showcase matching original section sequence */}
      <section id="watches-section" className="w-full border-t border-[#ECEAE2] bg-[#FCFCF9]">
        <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="text-center lg:col-span-5 lg:px-6">
              <p className="text-[11px] font-medium tracking-[0.08em] text-[#6E6C66]">
                {WATCHES_CATEGORY_CONTENT.eyebrow}
              </p>
              <h2 className="font-display mt-1 text-[28px] font-normal tracking-[0.04em] text-[#1D1D1B]">
                {WATCHES_CATEGORY_CONTENT.title}
              </h2>
              <p className="mx-auto mt-3 max-w-[400px] text-[13.5px] leading-[1.6] text-[#53514C]">
                {WATCHES_CATEGORY_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={onViewAll}
                className="mt-5 inline-flex h-[36px] items-center gap-1 rounded-[4px] bg-[#000000] px-5 text-[11.5px] font-medium text-white transition-colors hover:bg-[#222222]"
              >
                {WATCHES_CATEGORY_CONTENT.ctaLabel} &rsaquo;
              </button>

              <div className="mt-6 grid grid-cols-3 gap-3">
                {WATCHES_CATEGORY_CONTENT.subImages.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={onViewAll}
                    className="group text-center"
                  >
                    <AnimatedImage
                      src={item.image}
                      alt={item.title}
                      delay={idx * 0.08}
                      containerClassName="aspect-[261/216] w-full rounded-[2px] bg-[#F2F1EC]"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatedImage
                src={WATCHES_CATEGORY_CONTENT.mainImage}
                alt="A La Mode Watches Collection"
                ambientDrift
                containerClassName="aspect-[946/512] w-full rounded-[2px] bg-[#F2F1EC]"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACCESSORIES Showcase + Newly Uploaded Aigner Jewelry & Pens */}
      <section
        id="accessories-section"
        className="w-full border-t border-[#ECEAE2] bg-[#F2F1EC]"
      >
        <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <AnimatedImage
                src={ACCESSORIES_CATEGORY_CONTENT.mainImage}
                alt="A La Mode Fine Accessories"
                isCutout
                containerClassName="aspect-[261/216] w-full rounded-[2px] bg-white p-6"
                className="object-contain"
              />
            </div>

            <div className="text-center lg:col-span-7 lg:px-6">
              <p className="text-[11px] font-medium tracking-[0.08em] text-[#6E6C66]">
                {ACCESSORIES_CATEGORY_CONTENT.eyebrow}
              </p>
              <h2 className="font-display mt-1 text-[28px] font-normal tracking-[0.04em] text-[#1D1D1B]">
                {ACCESSORIES_CATEGORY_CONTENT.title}
              </h2>
              <p className="mx-auto mt-3 max-w-[440px] text-[13.5px] leading-[1.6] text-[#53514C]">
                {ACCESSORIES_CATEGORY_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={onViewAll}
                className="mt-4 inline-flex h-[36px] items-center gap-1 rounded-[4px] bg-[#000000] px-5 text-[11.5px] font-medium text-white transition-colors hover:bg-[#222222]"
              >
                {ACCESSORIES_CATEGORY_CONTENT.ctaLabel} &rsaquo;
              </button>
            </div>
          </div>

          {/* All 14 Newly Uploaded Aigner Jewelry & Executive Pens in Animated Showcase Grid */}
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5">
            {ACCESSORIES_ITEMS.slice(1).map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectProduct(item)}
                className="group text-center"
              >
                <AnimatedImage
                  src={item.image}
                  alt={item.name}
                  isCutout
                  delay={Math.min(idx * 0.04, 0.3)}
                  containerClassName="aspect-[305/392] w-full rounded-[2px] bg-white border border-[#E6E4DC]"
                  className="object-contain p-2.5"
                />
                <p className="mt-2 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#1D1D1B]">
                  {item.brand}
                </p>
                <p className="truncate text-[11.5px] text-[#5C5A55]">{item.name}</p>
                <p className="mt-0.5 text-[11.5px] font-medium text-[#1D1D1B] tabular-nums">
                  {item.priceBHD}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TRADITIONAL WEAR Showcase */}
      <section
        id="traditional-wear-section"
        className="w-full border-t border-[#ECEAE2] bg-[#FCFCF9]"
      >
        <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="text-center lg:col-span-5 lg:px-6">
              <p className="text-[11px] font-medium tracking-[0.08em] text-[#6E6C66]">
                {TRADITIONAL_CATEGORY_CONTENT.eyebrow}
              </p>
              <h2 className="font-display mt-1 text-[28px] font-normal tracking-[0.04em] text-[#1D1D1B]">
                {TRADITIONAL_CATEGORY_CONTENT.title}
              </h2>
              <p className="mx-auto mt-3 max-w-[440px] text-[13.5px] leading-[1.6] text-[#53514C]">
                {TRADITIONAL_CATEGORY_CONTENT.description}
              </p>
              <button
                type="button"
                onClick={onViewAll}
                className="mt-5 inline-flex h-[36px] items-center gap-1 rounded-[4px] bg-[#000000] px-5 text-[11.5px] font-medium text-white transition-colors hover:bg-[#222222]"
              >
                {TRADITIONAL_CATEGORY_CONTENT.ctaLabel} &rsaquo;
              </button>

              <div className="mt-6 grid grid-cols-4 gap-2.5">
                {TRADITIONAL_CATEGORY_CONTENT.subImages.map((img, idx) => (
                  <AnimatedImage
                    key={img.id}
                    src={img.image}
                    alt={img.title}
                    delay={idx * 0.08}
                    containerClassName="aspect-square w-full rounded-[2px] bg-[#F2F1EC]"
                    className="object-cover"
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatedImage
                src={TRADITIONAL_CATEGORY_CONTENT.mainImage}
                alt="Aigner Signature Red and White Shmagh"
                ambientDrift
                containerClassName="aspect-[946/512] w-full rounded-[2px] bg-[#F2F1EC]"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR BRANDS matching original section verbatim */}
      <section
        id="our-brands"
        className="w-full border-t border-[#ECEAE2] bg-[#F2F1EC]"
      >
        <div className="mx-auto max-w-[1360px] px-5 py-12 text-center sm:px-8">
          <h2 className="font-display text-[24px] font-normal tracking-[0.06em] text-[#1D1D1B]">
            OUR BRANDS
          </h2>

          <BrandMarqueeSlider variant="option1" onSelectBrand={onViewAll} />
        </div>
      </section>
    </>
  );
}
