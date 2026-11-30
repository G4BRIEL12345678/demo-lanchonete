import { useState } from 'react';
import { Flame, Lock, Menu, ShoppingBag, X } from 'lucide-react';
import type { StoreSettings } from '../types';

interface NavbarProps {
  settings: StoreSettings;
  cartCount: number;
  onOpenCart: () => void;
  onGoAdmin: () => void;
}

export function Navbar({
  settings,
  cartCount,
  onOpenCart,
  onGoAdmin,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Mais Vendidos', href: '#mais-vendidos' },
    { label: 'Cardápio', href: '#cardapio' },
    { label: 'Diferenciais', href: '#diferenciais' },
    { label: 'Avaliações', href: '#avaliacoes' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-brand-black/90 backdrop-blur-md">
      {/* Faixa superior indicando que é um modelo personalizável */}
      <div className="bg-brand-red px-4 py-1.5 text-center text-xs font-semibold tracking-wide text-white">
        MODELO DE DEMONSTRAÇÃO PERSONALIZÁVEL — TODOS OS TEXTOS, PREÇOS, FOTOS E LOGO SÃO ADAPTADOS PARA A SUA EMPRESA
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Área da Logo */}
        <a href="#inicio" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-red to-brand-yellow text-brand-black shadow-lg shadow-brand-red/20 transition-transform group-hover:scale-105">
            <Flame className="h-6 w-6 fill-current" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold leading-tight tracking-wider text-brand-yellow">
              {settings.logoText}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-widest text-zinc-400">
              {settings.storeName}
            </span>
          </div>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-brand-yellow"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Ações */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onGoAdmin}
            className="hidden items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-300 transition hover:border-brand-yellow hover:text-brand-yellow sm:inline-flex"
            title="Abrir Painel Administrativo"
          >
            <Lock className="h-3.5 w-3.5" />
            Painel Admin
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-xl bg-brand-red px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-red/25 transition hover:bg-red-500 active:scale-95"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Pedido</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-brand-yellow px-1.5 text-xs font-extrabold text-brand-black">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-zinc-800 p-2 text-zinc-300 hover:text-white lg:hidden"
            aria-label="Abrir menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="border-t border-zinc-800 bg-brand-surface px-4 pb-4 pt-3 lg:hidden">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-200 transition hover:bg-zinc-800 hover:text-brand-yellow"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onGoAdmin();
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm font-semibold text-brand-yellow"
            >
              <Lock className="h-4 w-4" />
              Acessar Painel Administrativo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
