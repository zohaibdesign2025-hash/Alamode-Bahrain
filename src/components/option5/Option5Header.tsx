import { Fragment, useEffect, useRef, useState } from 'react';
import {
  ACCESSORIES_ITEMS,
  NEW_ARRIVALS,
  SPECIAL_OFFERS,
} from '../../data/homepageData';

interface Option5HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch: (initialQuery?: string) => void;
  onOpenWishlist: () => void;
  onOpenCatalog: (category?: string) => void;
}

const FEATURED_DRAWER_CARDS = [
  {
    id: 'watches',
    title: 'Watches',
    subtitle: 'Swiss Heritage',
    category: 'Watches',
    image: '/assets/aistudio/WATCHES-946x512_a7449aee.jpg',
    alt: 'A La Mode Swiss & Heritage Watches',
  },
  {
    id: 'fragrances',
    title: 'Fragrances',
    subtitle: 'Haute Parfumerie',
    category: 'Fragrances',
    image: '/assets/aistudio/parfume-banner-oct26-1600x570_cec98bb8.jpg',
    alt: 'A La Mode Haute Parfumerie Collection',
  },
  {
    id: 'accessories',
    title: 'Leather & Pens',
    subtitle: 'Aigner & Gifts',
    category: 'Accessories',
    image: '/assets/aistudio/WOOLHOUSE_WEBSITE_BANNER_2020_NEW_1600x570_-1600x570_75ab98f0.jpg',
    alt: 'A La Mode Accessories & Wool House Atelier',
  },
];

const DESKTOP_DRAWER_LINKS = [
  { id: 'home', label: 'Home', href: '#o5-top' },
  { id: 'curated', label: 'Curated Drops', href: '#o5-curated' },
  { id: 'atelier', label: 'Atelier & Heritage', href: '#o5-atelier' },
  { id: 'boutiques', label: 'Eight Boutiques', href: '#o5-stores-intro' },
  { id: 'brands', label: 'Authorized Maisons', href: '#o5-brands' },
  { id: 'saved', label: 'Saved Pieces', action: 'wishlist' as const },
  { id: 'search', label: 'Search Catalog', action: 'search' as const },
];

const MOBILE_SECONDARY_LINKS = [
  { id: 'm-search', label: 'Search', action: 'search' as const },
  { id: 'm-catalog', label: 'Shop All', action: 'all' as const },
  { id: 'm-concierge', label: 'Boutiques', href: '#o5-stores-intro' },
  { id: 'm-brands', label: 'Brands', href: '#o5-brands' },
];

function WordRollText({ text }: { text: string }) {
  const words = text.split(' ').filter(Boolean);
  return (
    <span className="o5v-action-text" aria-hidden="true">
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="o5v-word">
            <span className="o5v-word-out">{word}</span>
            <span className="o5v-word-in">{word}</span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </span>
  );
}

export default function Option5Header({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  onOpenWishlist,
  onOpenCatalog,
}: Option5HeaderProps) {
  const [isNavOpened, setIsNavOpened] = useState(false);
  const [isShopAllHovered, setIsShopAllHovered] = useState(false);
  const [isTopZone, setIsTopZone] = useState(true);
  const [isPastHero, setIsPastHero] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down'>('up');

  const lastScrollY = useRef(0);
  const openedAtScrollY = useRef(0);
  const headerRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  const watchesCount = [...NEW_ARRIVALS, ...SPECIAL_OFFERS].filter(
    (item) => item.category === 'Watches'
  ).length;
  const fragranceCount = [...NEW_ARRIVALS, ...SPECIAL_OFFERS].filter(
    (item) => item.category === 'Fragrances'
  ).length;
  const accessoriesCount = ACCESSORIES_ITEMS.length;

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsTopZone(y <= 100);
      setIsPastHero(y > 520);

      if (Math.abs(y - lastScrollY.current) > 6) {
        setScrollDirection(y > lastScrollY.current ? 'down' : 'up');
        lastScrollY.current = y;
      }

      if (isNavOpened && Math.abs(y - openedAtScrollY.current) > 28) {
        setIsNavOpened(false);
      }
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isNavOpened]);

  useEffect(() => {
    if (!isNavOpened) return;
    openedAtScrollY.current = window.scrollY;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsNavOpened(false);
      }
    };

    const handlePointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        drawerRef.current &&
        !drawerRef.current.contains(target) &&
        headerRef.current &&
        !headerRef.current.contains(target)
      ) {
        setIsNavOpened(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isNavOpened]);

  const menuCollapsed = !isNavOpened && scrollDirection === 'down' && isPastHero;
  const shouldHideActions = !isNavOpened && scrollDirection === 'down' && isPastHero;
  const showHeaderBackground = isPastHero && !isTopZone && !isNavOpened;

  const mobilePrimaryItems = [
    {
      id: 'm-saved',
      label: 'Saved Pieces',
      count: wishlistCount,
      action: () => onOpenWishlist(),
    },
    {
      id: 'm-watches',
      label: 'Shop Watches',
      count: watchesCount,
      action: () => onOpenCatalog('Watches'),
    },
    {
      id: 'm-fragrances',
      label: 'Shop Fragrances',
      count: fragranceCount,
      action: () => onOpenCatalog('Fragrances'),
    },
    {
      id: 'm-accessories',
      label: 'Shop Accessories',
      count: accessoriesCount,
      action: () => onOpenCatalog('Accessories'),
    },
    { id: 'm-home', label: 'Home', href: '#o5-top' },
    { id: 'm-curated', label: 'Curated Drops', href: '#o5-curated' },
    { id: 'm-atelier', label: 'Atelier & Heritage', href: '#o5-atelier' },
    { id: 'm-stores', label: 'Eight Boutiques', href: '#o5-stores-intro' },
    { id: 'm-brands', label: 'Authorized Maisons', href: '#o5-brands' },
  ];

  const handleHrefClick = (href: string) => {
    setIsNavOpened(false);
    const id = href.replace(/^#/, '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`o5v-header ${
          showHeaderBackground ? 'o5v-header-bg-visible' : 'o5v-header-bg-hidden'
        } ${shouldHideActions ? 'o5v-header-scrolldown' : ''} ${
          isNavOpened ? 'o5v-header-nav-opened' : ''
        }`}
      >
        <div className="o5v-header-inner">
          {/* Left Zone: MENU / CLOSE 5-Dot Matrix Button + Shop All */}
          <div className="o5v-left-actions">
            <button
              type="button"
              onClick={() => setIsNavOpened((prev) => !prev)}
              aria-expanded={isNavOpened}
              aria-label={isNavOpened ? 'Close navigation menu' : 'Open navigation menu'}
              className={`o5v-menu-btn ${isNavOpened ? 'o5v-opened' : ''} ${
                menuCollapsed ? 'o5v-collapsed' : ''
              }`}
            >
              <div className="o5v-menu-bg-black" />
              <div className="o5v-menu-bg-white" />
              <div className="o5v-menu-text-wrapper">
                <span>MENU</span>
                <span className="o5v-menu-close">CLOSE</span>
              </div>
              <div
                className={`o5v-menu-icon ${isShopAllHovered ? 'o5v-rotated' : ''}`}
                aria-hidden="true"
              >
                <div className="o5v-corner o5v-corner-tl" />
                <div className="o5v-corner o5v-corner-bl" />
                <div className="o5v-corner o5v-corner-tr" />
                <div className="o5v-corner o5v-corner-br" />
                <div className="o5v-center-dot" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onOpenCatalog('All')}
              onMouseEnter={() => setIsShopAllHovered(true)}
              onMouseLeave={() => setIsShopAllHovered(false)}
              className={`o5v-shopall-btn ${isNavOpened ? 'o5v-nav-opened' : ''}`}
            >
              <span className="o5v-shopall-text">Shop All</span>
            </button>
          </div>

          {/* Center Zone: Exact Centered A La Mode Brand Logo */}
          <div id="brand-logo" className="o5v-logo-centered">
            <a
              href="#o5-top"
              aria-label="A La Mode home"
              onClick={(e) => {
                e.preventDefault();
                handleHrefClick('#o5-top');
              }}
              className="o5v-logo-link"
            >
              <img
                src="/assets/aistudio/logo_adc77c6c.png"
                alt="A La Mode"
                className="block h-[24px] w-auto object-contain sm:h-[28px]"
              />
            </a>
          </div>

          {/* Right Zone: Desktop Search + Always-Visible Cart Counter with Word-Roll & Underline */}
          <div
            className={`o5v-actions ${shouldHideActions ? 'o5v-actions-hidden' : ''}`}
          >
            <button
              type="button"
              onClick={() => {
                setIsNavOpened(false);
                onOpenSearch('');
              }}
              aria-label="Search catalog"
              className="o5v-action-btn o5v-action-desktop"
            >
              <WordRollText text="Search" />
              <span className="sr-only">Search</span>
              <span className="o5v-action-underline" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                setIsNavOpened(false);
                onOpenCart();
              }}
              aria-label={`Cart (${cartCount})`}
              className="o5v-action-btn"
            >
              <WordRollText text={`Cart (${cartCount})`} />
              <span className="sr-only">Cart ({cartCount})</span>
              <span className="o5v-action-underline" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop Overlay */}
      <div
        aria-hidden="true"
        onClick={() => setIsNavOpened(false)}
        className={`o5v-nav-overlay ${isNavOpened ? 'o5v-nav-overlay-visible' : ''}`}
      />

      {/* Top Full-Bleed Clip-Path Drawer (Desktop 3 Visual Cards + Col-20 Links / Mobile Hairline Menu) */}
      <div
        ref={drawerRef}
        aria-hidden={!isNavOpened}
        className={`o5v-nav-drawer ${isNavOpened ? 'o5v-nav-drawer-open' : ''}`}
      >
        <div className="o5v-nav-container">
          {/* Desktop Visual Collection Cards */}
          <div className="o5v-drawer-products">
            {FEATURED_DRAWER_CARDS.map((card, idx) => (
              <div key={card.id} className="o5v-drawer-product">
                <p className="o5v-drawer-product-title">
                  <span
                    className="o5v-drawer-slide"
                    style={{ transitionDelay: `${idx * 60 + 80}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIsNavOpened(false);
                        onOpenCatalog(card.category);
                      }}
                      className="o5v-drawer-title-btn"
                    >
                      <span aria-hidden="true">
                        <span className="o5v-word">
                          <span className="o5v-word-out">{card.title}</span>
                          <span className="o5v-word-in">{card.title}</span>
                        </span>
                        <span className="o5v-drawer-product-sub"> ({card.subtitle})</span>
                      </span>
                      <span className="sr-only">{card.title}</span>
                    </button>
                  </span>
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setIsNavOpened(false);
                    onOpenCatalog(card.category);
                  }}
                  aria-label={card.title}
                  className="o5v-drawer-card"
                  style={{ transitionDelay: `${idx * 80}ms` }}
                >
                  <img src={card.image} alt={card.alt} />
                </button>
              </div>
            ))}
          </div>

          {/* Desktop Column-20 Vertical Nav Links with Bullet Dot & Word Roll */}
          <ul className="o5v-drawer-links">
            {DESKTOP_DRAWER_LINKS.map((link, idx) => (
              <li key={link.id} className="o5v-drawer-link-item">
                <span
                  className="o5v-drawer-slide"
                  style={{ transitionDelay: `${idx * 45 + 60}ms` }}
                >
                  {link.href ? (
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleHrefClick(link.href);
                      }}
                      className="o5v-nav-link"
                    >
                      <WordRollText text={link.label} />
                      <span className="sr-only">{link.label}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setIsNavOpened(false);
                        if (link.action === 'wishlist') onOpenWishlist();
                        if (link.action === 'search') onOpenSearch('');
                      }}
                      className="o5v-nav-link"
                    >
                      <WordRollText text={link.label} />
                      <span className="sr-only">{link.label}</span>
                    </button>
                  )}
                </span>
              </li>
            ))}
          </ul>

          {/* Mobile Responsive Navigation Drawer */}
          <div className="o5v-mobile-bottom">
            <ul className="o5v-mobile-primary-links">
              {mobilePrimaryItems.map((item, idx) => (
                <li key={item.id} className="o5v-mobile-primary-item">
                  {idx === 0 && (
                    <span
                      className="o5v-mobile-primary-line o5v-mobile-primary-line-top"
                      aria-hidden="true"
                    />
                  )}
                  <span className="o5v-mobile-link-mask">
                    <span
                      className="o5v-drawer-slide"
                      style={{ transitionDelay: `${idx * 40 + 60}ms` }}
                    >
                      {item.href ? (
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleHrefClick(item.href!);
                          }}
                          className="o5v-mobile-nav-link"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setIsNavOpened(false);
                            item.action?.();
                          }}
                          className="o5v-mobile-nav-link"
                        >
                          {item.label}{' '}
                          {typeof item.count === 'number' && item.count > 0 && (
                            <span className="o5v-product-count">({item.count})</span>
                          )}
                        </button>
                      )}
                    </span>
                  </span>
                  <span
                    className="o5v-mobile-primary-line"
                    style={{ transitionDelay: `${idx * 40 + 80}ms` }}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>

            <div className="o5v-mobile-secondary-section">
              <ul className="o5v-mobile-secondary-links">
                {MOBILE_SECONDARY_LINKS.map((item, idx) => (
                  <li key={item.id} className="o5v-mobile-secondary-item">
                    <span
                      className="o5v-drawer-slide"
                      style={{ transitionDelay: `${idx * 45 + 140}ms` }}
                    >
                      {item.href ? (
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            handleHrefClick(item.href!);
                          }}
                          className="o5v-mobile-nav-link"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setIsNavOpened(false);
                            if (item.action === 'search') onOpenSearch('');
                            if (item.action === 'all') onOpenCatalog('All');
                          }}
                          className="o5v-mobile-nav-link"
                        >
                          {item.label}
                        </button>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="o5v-mobile-credits">
              <span className="o5v-mobile-credits-line" aria-hidden="true" />
              <span className="o5v-mobile-credits-mask">
                <span className="o5v-drawer-slide">A LA MODE BAHRAIN.</span>
              </span>
              <span className="o5v-mobile-credits-mask">
                <span className="o5v-drawer-slide">All rights reserved</span>
              </span>
            </footer>
          </div>
        </div>
      </div>
    </>
  );
}
