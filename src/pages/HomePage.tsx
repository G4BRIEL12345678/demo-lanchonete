import { Flame } from 'lucide-react';
import { CartDrawer } from '../components/CartDrawer';
import { FeaturesAndReviews } from '../components/FeaturesAndReviews';
import { Footer } from '../components/Footer';
import { Hero } from '../components/Hero';
import { MenuSection } from '../components/MenuSection';
import { Navbar } from '../components/Navbar';
import { ProductCard } from '../components/ProductCard';
import type { CartItem, CategoryItem, Product, StoreSettings } from '../types';

interface HomePageProps {
  products: Product[];
  categories: CategoryItem[];
  settings: StoreSettings;
  cartItems: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  onOpenCart: () => void;
  onCloseCart: () => void;
  onAddToCart: (product: Product) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveFromCart: (productId: string) => void;
  onClearCart: () => void;
  onGoAdmin: () => void;
}

export function HomePage({
  products,
  categories,
  settings,
  cartItems,
  cartCount,
  cartSubtotal,
  isCartOpen,
  onOpenCart,
  onCloseCart,
  onAddToCart,
  onUpdateQty,
  onRemoveFromCart,
  onClearCart,
  onGoAdmin,
}: HomePageProps) {
  const bestSellers = products.filter((p) => p.active && p.featured);

  const scrollToMenu = () => {
    const el = document.getElementById('cardapio');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-black text-white">
      <Navbar
        settings={settings}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        onGoAdmin={onGoAdmin}
      />

      <main>
        <Hero settings={settings} onOrderNow={scrollToMenu} />

        {/* Seção Mais Vendidos */}
        <section
          id="mais-vendidos"
          className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-yellow">
                <Flame className="h-4 w-4 text-brand-red" />
                Destaques da Casa
              </span>
              <h2 className="mt-1 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
                Mais <span className="text-brand-red">Vendidos</span>
              </h2>
            </div>
            <a
              href="#cardapio"
              className="text-sm font-bold text-brand-yellow hover:underline"
            >
              Ver todos os itens →
            </a>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={onAddToCart}
              />
            ))}
          </div>
        </section>

        {/* Cardápio Completo */}
        <MenuSection
          products={products}
          categories={categories}
          onAddToCart={onAddToCart}
        />

        {/* Diferenciais e Avaliações */}
        <FeaturesAndReviews />
      </main>

      <Footer settings={settings} onGoAdmin={onGoAdmin} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={onCloseCart}
        items={cartItems}
        subtotal={cartSubtotal}
        settings={settings}
        onUpdateQty={onUpdateQty}
        onRemove={onRemoveFromCart}
        onClear={onClearCart}
      />
    </div>
  );
}
