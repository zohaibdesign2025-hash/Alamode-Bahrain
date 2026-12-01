import { Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import AppStoreBadges from './AppStoreBadges';
import PaymentStrip from './PaymentStrip';
import { FOOTER_CONTENT } from '../data/homepageData';

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E6E4DC] bg-[#161614] text-[#FCFCF9]">
      <div className="mx-auto max-w-[1360px] px-5 py-14 sm:px-8">
        {/* Option 1 Editorial Multi-Column Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 lg:grid-cols-12">
          {/* Brand Editorial Column */}
          <div className="lg:col-span-4">
            <img
              src="/assets/aistudio/logo_adc77c6c.png"
              alt="A La Mode"
              className="h-9 w-auto object-contain brightness-0 invert"
            />
            <p className="mt-4 max-w-[360px] text-[13.5px] leading-[1.65] text-white/80">
              {FOOTER_CONTENT.description}
            </p>
            <div className="mt-6 flex items-center gap-4 text-white/80">
              <a href="#o1-top" aria-label="Facebook" className="transition-colors hover:text-white">
                <Facebook className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a href="#o1-top" aria-label="Instagram" className="transition-colors hover:text-white">
                <Instagram className="h-4 w-4" strokeWidth={1.6} />
              </a>
              <a href="#o1-top" aria-label="WhatsApp" className="transition-colors hover:text-white">
                <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-[15px] font-normal tracking-[0.03em] text-white">
              Categories
            </h4>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/75">
              {FOOTER_CONTENT.categoriesLinks.map((label) => (
                <li key={label}>
                  <a href="#new-arrivals" className="transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitemap Column */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-[15px] font-normal tracking-[0.03em] text-white">
              Sitemap
            </h4>
            <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/75">
              {FOOTER_CONTENT.sitemapLinks.map((label) => (
                <li key={label}>
                  <a href="#stores-intro" className="transition-colors hover:text-white">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us & Mobile Apps in Option 1 Design */}
          <div className="lg:col-span-4">
            <h4 className="font-display text-[15px] font-normal tracking-[0.03em] text-white">
              Contact Us
            </h4>
            <div className="mt-4 space-y-2.5 text-[13px] text-white/85 tabular-nums">
              <p className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 text-[#7AC7AE]" strokeWidth={1.6} />
                {FOOTER_CONTENT.phone}
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="h-3.5 w-3.5 text-[#7AC7AE]" strokeWidth={1.6} />
                {FOOTER_CONTENT.whatsapp}
              </p>
            </div>

            <AppStoreBadges href="#o1-top" className="mt-6" />
          </div>
        </div>

        {/* Bottom Payment Strip & Attribution */}
        <div className="flex flex-col items-start justify-between gap-5 pt-8 text-[11.5px] text-white/70 lg:flex-row lg:items-center">
          <PaymentStrip variant="dark" />

          <div className="flex flex-wrap items-center gap-4 text-[11.5px] text-white/75">
            <span>{FOOTER_CONTENT.copyright}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{FOOTER_CONTENT.poweredBy}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
