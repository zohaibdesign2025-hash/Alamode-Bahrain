import { Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import AppStoreBadges from '../AppStoreBadges';
import PaymentStrip from '../PaymentStrip';
import { FOOTER_CONTENT } from '../../data/homepageData';

export default function Option2Footer() {
  return (
    <footer className="w-full border-t border-[#E6E6E6] bg-white">
      <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <img
              src="/assets/aistudio/logo_adc77c6c.png"
              alt="A La Mode"
              className="h-8 w-auto object-contain"
            />
            <p className="font-editorial mt-4 max-w-[360px] text-[15px] leading-[1.55] text-[#444444]">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-4">
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1C1C1C]">
                CATEGORIES
              </h4>
              <ul className="mt-3.5 space-y-2 text-[12px] text-[#333333]">
                {FOOTER_CONTENT.categoriesLinks.map((label) => (
                  <li key={label}>
                    <a href="#o2-new-arrivals" className="hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1C1C1C]">
                SITEMAP
              </h4>
              <ul className="mt-3.5 space-y-2 text-[12px] text-[#333333]">
                {FOOTER_CONTENT.sitemapLinks.map((label) => (
                  <li key={label}>
                    <a href="#o2-stores-intro" className="hover:underline">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#1C1C1C]">
              CONTACT US
            </h4>
            <div className="mt-3.5 space-y-2 text-[12.5px] text-[#333333] tabular-nums">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                {FOOTER_CONTENT.phone}
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5" />
                {FOOTER_CONTENT.whatsapp}
              </p>
            </div>

            <AppStoreBadges href="#o2-top" className="mt-5" />

            <div className="mt-5 flex items-center gap-3">
              <a
                href="#o2-top"
                aria-label="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1C1C] text-white hover:opacity-80"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.8} />
              </a>
              <a
                href="#o2-top"
                aria-label="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1C1C] text-white hover:opacity-80"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.8} />
              </a>
              <a
                href="#o2-top"
                aria-label="WhatsApp"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1C1C] text-white hover:opacity-80"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E6E6E6]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-4 px-4 py-6 text-[11.5px] text-[#555555] lg:flex-row lg:items-center sm:px-8">
          <PaymentStrip />
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#555555]">
            <span>{FOOTER_CONTENT.copyright}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{FOOTER_CONTENT.poweredBy}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
