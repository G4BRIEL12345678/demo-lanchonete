import { ArrowRight, Clock, Flame, MapPin, UtensilsCrossed } from 'lucide-react';
import { FALLBACK_IMAGE, HERO_BANNER_IMAGE } from '../data/demoData';
import type { StoreSettings } from '../types';

interface HeroProps {
  settings: StoreSettings;
  onOrderNow: () => void;
}

export function Hero({ settings, onOrderNow }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-zinc-800/80 bg-brand-black"
    >
      {/* Imagem de Fundo */}
      <div className="absolute inset-0">
        <img
          src={HERO_BANNER_IMAGE}
          alt="Hambúrguer artesanal suculento em destaque"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-yellow/30 bg-brand-yellow/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-yellow">
            <Flame className="h-4 w-4" />
            {settings.storeName}
          </div>

          <h1 className="font-display text-4xl font-bold uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hambúrguer Artesanal{' '}
            <span className="text-brand-yellow">Na Brasa</span>, Pedido em{' '}
            <span className="text-brand-red">Segundos</span>.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Apresente seu cardápio com visual de grande rede, receba pedidos
            organizados direto no WhatsApp e venda muito mais sem pagar comissão
            por pedido.
          </p>

          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onOrderNow}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-7 py-4 text-base font-bold text-white shadow-xl shadow-brand-red/30 transition hover:-translate-y-0.5 hover:bg-red-500"
            >
              Peça agora
              <ArrowRight className="h-5 w-5" />
            </button>

            <a
              href="#cardapio"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-7 py-4 text-base font-bold text-white backdrop-blur-sm transition hover:border-brand-yellow hover:text-brand-yellow"
            >
              <UtensilsCrossed className="h-5 w-5" />
              Ver cardápio
            </a>
          </div>

          <div className="mt-9 grid gap-3 border-t border-zinc-800/90 pt-6 text-sm text-zinc-300 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
              <span>{settings.openingHours}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
              <span>{settings.address}</span>
            </div>
          </div>
        </div>

        {/* Cartão de destaque visual no Desktop */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-brand-surface/90 p-3 shadow-2xl">
            <img
              src={HERO_BANNER_IMAGE}
              alt="Hambúrguer artesanal de demonstração"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMAGE;
              }}
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <div className="mt-4 flex items-center justify-between px-2 pb-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-yellow">
                  Destaque da Casa
                </p>
                <p className="font-display text-xl font-bold text-white">
                  SEU NOME AQUI
                </p>
              </div>
              <span className="rounded-xl bg-brand-yellow px-3.5 py-2 text-xs font-extrabold uppercase text-brand-black">
                SEU PREÇO AQUI
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
