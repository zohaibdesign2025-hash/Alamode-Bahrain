import { Headphones, Lock, ThumbsUp, Truck } from 'lucide-react';
import { STORES_INTRO } from '../data/homepageData';

const badgeIcons = {
  shipping: Truck,
  checkout: Lock,
  service: Headphones,
  guarantee: ThumbsUp,
};

export default function EditorialIntro() {
  return (
    <section id="stores-intro" className="w-full bg-[#F2F1EC]">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8 lg:py-16">
        <div className="mx-auto max-w-[780px] text-center">
          <h1 className="font-display text-[28px] font-normal text-[#1D1D1B] sm:text-[32px]">
            {STORES_INTRO.heading}
          </h1>
          <p className="mt-4 text-[14px] leading-[1.7] text-[#53514C]">
            {STORES_INTRO.body}
          </p>
          <a
            href="#our-brands"
            className="mt-6 inline-flex h-[38px] items-center justify-center rounded-[4px] bg-[#000000] px-6 text-[11px] font-medium tracking-[0.09em] text-white transition-colors hover:bg-[#222222]"
          >
            {STORES_INTRO.ctaLabel}
          </a>
        </div>

        <div className="mx-auto mt-10 grid max-w-[820px] grid-cols-2 gap-6 border-t border-[#E0DDD3] pt-8 sm:grid-cols-4">
          {STORES_INTRO.badges.map((badge) => {
            const Icon = badgeIcons[badge.id as keyof typeof badgeIcons];
            return (
              <div
                key={badge.id}
                className="flex flex-col items-center gap-2 text-center"
              >
                <Icon className="h-5 w-5 text-[#1D1D1B]" strokeWidth={1.6} />
                <span className="whitespace-pre-line text-[10.5px] font-medium tracking-[0.08em] text-[#1D1D1B]">
                  {badge.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
