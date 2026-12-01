import { useState } from 'react';
import Option5Header from './components/option5/Option5Header';
import Option5Hero from './components/option5/Option5Hero';
import Option5ProductShowcase from './components/option5/Option5ProductShowcase';
import Option5EditorialSections from './components/option5/Option5EditorialSections';
import Option5Footer from './components/option5/Option5Footer';
import {
  Option5CatalogModal,
  Option5ProductModal,
} from './components/option5/Option5Modals';
import { CartDrawer, type CartEntry } from './components/CartDrawer';
import type { ProductItem } from './data/homepageData';

interface Option5ViewProps {
  cart: CartEntry[];
  onAddToBag: (product: ProductItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Option5View({
  cart,
  onAddToBag,
  onUpdateQty,
  onRemove,
}: Option5ViewProps) {
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['agw-299001-s']);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(
    null
  );
  const [catalogState, setCatalogState] = useState<{
    mode: 'all' | 'search' | 'wishlist';
    query: string;
    category?: string;
  } | null>(null);

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToCurated = () => {
    document
      .getElementById('o5-curated')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="option5-root min-h-screen bg-[#E0DCCF] text-[#0F0F0F]">
      <Option5Header
        cartCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenSearch={(initialQuery = '') =>
          setCatalogState({ mode: 'search', query: initialQuery, category: 'All' })
        }
        onOpenWishlist={() =>
          setCatalogState({ mode: 'wishlist', query: '', category: 'All' })
        }
        onOpenCatalog={(category = 'All') =>
          setCatalogState({ mode: 'all', query: '', category })
        }
      />

      <main>
        <Option5Hero
          onExploreCollection={scrollToCurated}
          onOpenCatalog={() => setCatalogState({ mode: 'all', query: '', category: 'All' })}
        />

        <Option5ProductShowcase
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={setSelectedProduct}
          onOpenCatalog={() => setCatalogState({ mode: 'all', query: '', category: 'All' })}
        />

        <Option5EditorialSections
          onOpenCatalog={() => setCatalogState({ mode: 'all', query: '', category: 'All' })}
        />
      </main>

      <Option5Footer />

      <Option5ProductModal
        product={selectedProduct}
        wishlisted={
          selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={(p) => {
          onAddToBag(p);
          setCartOpen(true);
        }}
      />

      <Option5CatalogModal
        open={catalogState !== null}
        initialMode={catalogState?.mode ?? 'all'}
        initialQuery={catalogState?.query ?? ''}
        initialCategory={catalogState?.category ?? 'All'}
        wishlistIds={wishlistIds}
        onClose={() => setCatalogState(null)}
        onSelectProduct={setSelectedProduct}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={onUpdateQty}
        onRemove={onRemove}
      />
    </div>
  );
}
