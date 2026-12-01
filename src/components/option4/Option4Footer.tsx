import { Facebook, Headphones, Instagram, Lock, MessageCircle, Phone, ThumbsUp, Truck } from 'lucide-react';
import AppStoreBadges from '../AppStoreBadges';
import PaymentStrip from '../PaymentStrip';
import { FOOTER_CONTENT, STORES_INTRO } from '../../data/homepageData';

const badgeIcons = {
  shipping: Truck,
  checkout: Lock,
  service: Headphones,
  guarantee: ThumbsUp,
};

export default function Option4Footer() {
  return (
    <footer className="w-full border-t border-[#EBEBEB] bg-[#FAFAFA] text-[#1C1C1C]">
      {/* Trust Pillars Strip matching clean boutique utility */}
      <div className="border-b border-[#EBEBEB] bg-white">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-4 sm:px-8">
          {STORES_INTRO.badges.map((badge) => {
            const Icon = badgeIcons[badge.id as keyof typeof badgeIcons];
            return (
              <div key={badge.id} className="flex items-center justify-center gap-3 text-center">
                <Icon className="h-4 w-4 shrink-0 text-[#1C1C1C]" strokeWidth={1.4} />
                <span className="text-[10.5px] font-medium uppercase tracking-[0.09em] text-[#333333]">
                  {badge.title.replace('\n', ' ')}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Moda Operandi-Style Multi-Column Footer */}
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1C1C1C]">
              CATEGORIES
            </h4>
            <ul className="mt-4 space-y-2.5 text-[11.5px] text-[#555555]">
              {FOOTER_CONTENT.categoriesLinks.map((label) => (
                <li key={label}>
                  <a href="#o4-new-arrivals" className="hover:text-[#1C1C1C] hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1C1C1C]">
              SITEMAP
            </h4>
            <ul className="mt-4 space-y-2.5 text-[11.5px] text-[#555555]">
              {FOOTER_CONTENT.sitemapLinks.map((label) => (
                <li key={label}>
                  <a href="#o4-stores-intro" className="hover:text-[#1C1C1C] hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1C1C1C]">
              CONTACT US
            </h4>
            <div className="mt-4 space-y-2.5 text-[11.5px] text-[#555555] tabular-nums">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" strokeWidth={1.4} />
                {FOOTER_CONTENT.phone}
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.4} />
                {FOOTER_CONTENT.whatsapp}
              </p>
            </div>
          </div>

          <div className="col-span-2 md:col-span-2">
            <img
              src="/assets/aistudio/logo_adc77c6c.png"
              alt="A La Mode"
              className="h-7 w-auto object-contain"
            />
            <p className="mt-3 max-w-[420px] text-[11.5px] leading-[1.6] text-[#555555]">
              {FOOTER_CONTENT.description}
            </p>
            <AppStoreBadges href="#o4-top" className="mt-5" />
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar with Exact 10 Payment Methods, Social Icons & Attribution */}
      <div className="border-t border-[#E6E6E6] bg-[#FAFAFA]">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-4 px-4 py-6 text-[11px] text-[#666666] lg:flex-row lg:items-center sm:px-8">
          <PaymentStrip />

          <div className="flex items-center gap-4 text-[#1C1C1C]">
            <a href="#o4-top" aria-label="Instagram" className="hover:opacity-65">
              <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
            <a href="#o4-top" aria-label="Facebook" className="hover:opacity-65">
              <Facebook className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
            <a href="#o4-top" aria-label="WhatsApp" className="hover:opacity-65">
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.5} />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#666666]">
            <span>{FOOTER_CONTENT.copyright}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{FOOTER_CONTENT.poweredBy}</span>
          </div>
        </div>

        <div className="pb-6 text-center text-[10px] tracking-[0.3em] text-[#555555]">
          A &middot; L &middot; M
        </div>
      </div>
    </footer>
  );
}
