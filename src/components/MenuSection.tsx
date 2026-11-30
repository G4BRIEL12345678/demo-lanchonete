import { useMemo, useState } from 'react';
import { Search, Utensils } from 'lucide-react';
import type { CategoryItem, Product } from '../types';
import { ProductCard } from './ProductCard';

interface MenuSectionProps {
  products: Product[];
  categories: CategoryItem[];
  onAddToCart: (product: Product) => void;
}

export function MenuSection({
  products,
  categories,
  onAddToCart,
}: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  const activeProducts = useMemo(
    () => products.filter((p) => p.active),
    [products]
  );

  const filteredProducts = useMemo(() => {
    return activeProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todos' || product.category === selectedCategory;
      const term = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        (product.imageLabel?.toLowerCase().includes(term) ?? false);
      return matchesCategory && matchesSearch;
    });
  }, [activeProducts, selectedCategory, searchTerm]);

  return (
    <section id="cardapio" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-red">
            <Utensils className="h-4 w-4" />
            Cardápio Digital Completo
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-white sm:text-4xl">
            Escolha Seu <span className="text-brand-yellow">Pedido</span>
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            Todos os espaços com &quot;SEU NOME AQUI&quot; e &quot;SEU PREÇO AQUI&quot; são
            personalizados com o cardápio real da sua lanchonete.
          </p>
        </div>

        {/* Busca */}
        <div className="relative w-full md:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar categoria ou item..."
            className="w-full rounded-xl border border-zinc-800 bg-brand-surface py-3 pl-10 pr-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-brand-yellow"
          />
        </div>
      </div>

      {/* Filtros de Categorias */}
      <div className="mt-8 flex gap-2.5 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('Todos')}
          className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition ${
            selectedCategory === 'Todos'
              ? 'bg-brand-yellow text-brand-black shadow-lg shadow-brand-yellow/20'
              : 'border border-zinc-800 bg-brand-surface text-zinc-300 hover:border-zinc-600'
          }`}
        >
          Todos ({activeProducts.length})
        </button>

        {categories.map((cat) => {
          const count = activeProducts.filter((p) => p.category === cat.name).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.name)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition ${
                selectedCategory === cat.name
                  ? 'bg-brand-red text-white shadow-lg shadow-brand-red/25'
                  : 'border border-zinc-800 bg-brand-surface text-zinc-300 hover:border-zinc-600'
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Grade de Produtos */}
      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-zinc-800 bg-brand-surface p-10 text-center">
          <p className="text-zinc-400">
            Nenhum item encontrado para o filtro selecionado.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAdd={onAddToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}
