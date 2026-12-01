import LuxuryWatchCanvas from './LuxuryWatchCanvas';

interface Option2HeroBannerProps {
  onShopNow: () => void;
}

export default function Option2HeroBanner({ onShopNow }: Option2HeroBannerProps) {
  return (
    <section id="o2-top" className="w-full bg-white">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-8">
        <div className="relative h-[430px] w-full overflow-hidden bg-[#080A0D] sm:h-[490px] lg:h-[540px]">
          <LuxuryWatchCanvas />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/72 via-black/32 to-transparent" />
          <div className="absolute bottom-9 left-6 z-10 max-w-[440px] sm:bottom-12 sm:left-12 lg:bottom-14 lg:left-14">
            <h1 className="font-editorial text-[36px] font-normal leading-[1.12] tracking-[-0.01em] text-white sm:text-[44px] lg:text-[48px]">
              A La Mode Stores
            </h1>
            <button
              type="button"
              onClick={onShopNow}
              className="mt-6 inline-flex h-[42px] min-w-[205px] items-center justify-center rounded-[3px] bg-[#FFFFFF] px-8 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#000000] transition-colors hover:bg-[#EFEFEF]"
            >
              SHOP NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
