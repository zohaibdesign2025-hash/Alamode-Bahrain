import { Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import AppStoreBadges from '../AppStoreBadges';
import PaymentStrip from '../PaymentStrip';
import { FOOTER_CONTENT } from '../../data/homepageData';

export default function Option5Footer() {
  return (
    <footer className="w-full bg-[#E0DCCF] pb-16 pt-16 text-[#0F0F0F]">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#0F0F0F]/12 pb-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#o5-top"
              aria-label="A La Mode Home"
              className="inline-block"
            >
              <img
                src="/assets/aistudio/logo_adc77c6c.png"
                alt="A La Mode"
                className="h-8 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-[390px] text-[14.5px] leading-[1.65] text-[#4A473F]">
              {FOOTER_CONTENT.description}
            </p>
            <AppStoreBadges href="#o5-top" className="mt-6" />
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[13px] font-semibold text-[#0F0F0F]">
              Categories
            </h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#4A473F]">
              {FOOTER_CONTENT.categoriesLinks.map((label) => (
                <li key={label}>
                  <a
                    href="#o5-curated"
                    className="transition-colors hover:text-[#0F0F0F] hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="text-[13px] font-semibold text-[#0F0F0F]">
              Boutique Guide
            </h4>
            <ul className="mt-4 space-y-2.5 text-[14px] text-[#4A473F]">
              {FOOTER_CONTENT.sitemapLinks.map((label) => (
                <li key={label}>
                  <a
                    href="#o5-stores-intro"
                    className="transition-colors hover:text-[#0F0F0F] hover:underline"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-[13px] font-semibold text-[#0F0F0F]">
              Concierge &amp; Channels
            </h4>
            <div className="mt-4 space-y-2.5 text-[14px] text-[#4A473F] tabular-nums">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-[#0F0F0F]" strokeWidth={1.5} />
                {FOOTER_CONTENT.phone}
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle
                  className="h-4 w-4 text-[#0F0F0F]"
                  strokeWidth={1.5}
                />
                {FOOTER_CONTENT.whatsapp}
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="#o5-top"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-[#EFEEE9] text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="#o5-top"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-[#EFEEE9] text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href="#o5-top"
                aria-label="WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0F0F0F]/15 bg-[#EFEEE9] text-[#0F0F0F] transition-colors hover:border-[#0F0F0F]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-5 py-7 lg:flex-row lg:items-center">
          <PaymentStrip />
          <div className="flex flex-wrap items-center gap-3 text-[13px] text-[#57544D]">
            <span>{FOOTER_CONTENT.copyright}</span>
            <span aria-hidden="true">·</span>
            <span>{FOOTER_CONTENT.poweredBy}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
