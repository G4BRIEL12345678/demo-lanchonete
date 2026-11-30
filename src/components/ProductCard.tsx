import { Plus, Sparkles } from 'lucide-react';
import { FALLBACK_IMAGE } from '../data/demoData';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

export function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-brand-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow/50 hover:shadow-2xl hover:shadow-brand-red/10">
      {/* Foto do produto */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-zinc-900">
        <img
          src={product.imageUrl}
          alt={product.imageLabel || product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-brand-black/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-zinc-200 backdrop-blur-sm">
            {product.category}
          </span>
          {product.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-yellow px-2.5 py-1 text-[11px] font-extrabold uppercase text-brand-black">
              <Sparkles className="h-3 w-3" />
              Mais Vendido
            </span>
          )}
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-display text-xl font-bold tracking-wide text-white">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {product.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-zinc-800/80 pt-4">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
              Valor editável
            </span>
            <span className="text-base font-extrabold text-brand-yellow">
              {product.displayPrice}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAdd(product)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-red px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-500 active:scale-95"
          >
            <Plus className="h-4 w-4" />
            Pedir
          </button>
        </div>
      </div>
    </article>
  );
}
