import { Facebook, Instagram, MessageCircle, Phone } from 'lucide-react';
import AppStoreBadges from '../AppStoreBadges';
import PaymentStrip from '../PaymentStrip';
import { FOOTER_CONTENT } from '../../data/homepageData';

export default function Option3Footer() {
  return (
    <footer className="w-full bg-[#F2F2F2] text-[#222222]">
      <div className="mx-auto max-w-[1360px] px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand Description */}
          <div>
            <img
              src="/assets/aistudio/logo_adc77c6c.png"
              alt="A La Mode"
              className="h-7 w-auto object-contain"
            />
            <p className="mt-4 text-[13px] leading-[1.6] text-[#444444]">
              {FOOTER_CONTENT.description}
            </p>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h4 className="text-[13px] font-semibold text-[#222222]">
              Categories
            </h4>
            <ul className="mt-3 space-y-2 text-[13px] text-[#444444]">
              {FOOTER_CONTENT.categoriesLinks.map((label) => (
                <li key={label}>
                  <a href="#o3-new-arrivals" className="hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sitemap */}
          <div>
            <h4 className="text-[13px] font-semibold text-[#222222]">Sitemap</h4>
            <ul className="mt-3 space-y-2 text-[13px] text-[#444444]">
              {FOOTER_CONTENT.sitemapLinks.map((label) => (
                <li key={label}>
                  <a href="#o3-stores-intro" className="hover:underline">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us, App Download Content in Farfetch Style & Socials */}
          <div>
            <h4 className="text-[13px] font-semibold text-[#222222]">
              Contact Us
            </h4>
            <div className="mt-3 space-y-2 text-[13px] text-[#444444] tabular-nums">
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" />
                {FOOTER_CONTENT.phone}
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="h-3.5 w-3.5" />
                {FOOTER_CONTENT.whatsapp}
              </p>
            </div>

            <AppStoreBadges href="#o3-top" className="mt-4" />

            <div className="mt-5 flex items-center gap-3.5 text-[#222222]">
              <a
                href="#o3-top"
                aria-label="Facebook"
                className="transition-opacity hover:opacity-70"
              >
                <Facebook className="h-4 w-4" strokeWidth={1.7} />
              </a>
              <a
                href="#o3-top"
                aria-label="Instagram"
                className="transition-opacity hover:opacity-70"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.7} />
              </a>
              <a
                href="#o3-top"
                aria-label="WhatsApp"
                className="transition-opacity hover:opacity-70"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & All 10 Payment Methods Bar */}
      <div className="border-t border-[#E0E0E0]">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-4 py-5 text-[12px] text-[#555555] lg:flex-row lg:items-center sm:px-8">
          <PaymentStrip />
          <div className="flex flex-wrap items-center gap-3 text-[12px] text-[#555555]">
            <span>{FOOTER_CONTENT.copyright}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{FOOTER_CONTENT.poweredBy}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
