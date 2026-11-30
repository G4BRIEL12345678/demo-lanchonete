import { Clock, Facebook, Flame, Instagram, MapPin, MessageCircle } from 'lucide-react';
import type { StoreSettings } from '../types';

interface FooterProps {
  settings: StoreSettings;
  onGoAdmin: () => void;
}

export function Footer({ settings, onGoAdmin }: FooterProps) {
  const cleanPhone = settings.whatsappNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    `Olá, ${settings.storeName}! Vim pelo site e gostaria de mais informações.`
  )}`;

  return (
    <footer
      id="contato"
      className="border-t border-zinc-800 bg-brand-surface pt-14 text-zinc-300"
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* Marca */}
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-red to-brand-yellow text-brand-black">
              <Flame className="h-5 w-5 fill-current" />
            </div>
            <div>
              <p className="font-display text-lg font-bold text-brand-yellow">
                {settings.logoText}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                {settings.storeName}
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400">
            Site comercial de demonstração desenvolvido para hamburguerias e
            lanchonetes. Pronto para personalizar com a identidade, cardápio e
            WhatsApp da sua empresa.
          </p>
        </div>

        {/* Horário e Endereço */}
        <div className="space-y-4">
          <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">
            Funcionamento e Localização
          </h3>
          <div className="flex items-start gap-2.5 text-sm text-zinc-400">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
            <span>{settings.openingHours}</span>
          </div>
          <div className="flex items-start gap-2.5 text-sm text-zinc-400">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
            <span>{settings.address}</span>
          </div>
        </div>

        {/* Redes Sociais e Contato */}
        <div className="space-y-4">
          <h3 className="font-display text-base font-bold uppercase tracking-wider text-white">
            Redes Sociais e Pedidos
          </h3>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-green-500"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-brand-black px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-brand-yellow hover:text-brand-yellow"
            >
              <Instagram className="h-4 w-4" />
              Instagram
            </a>
            <a
              href={settings.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-brand-black px-4 py-2.5 text-sm font-semibold text-zinc-200 transition hover:border-brand-yellow hover:text-brand-yellow"
            >
              <Facebook className="h-4 w-4" />
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800/80 bg-brand-black py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} {settings.storeName} — Projeto de
            Demonstração Comercial.
          </p>
          <button
            type="button"
            onClick={onGoAdmin}
            className="font-semibold text-zinc-400 transition hover:text-brand-yellow"
          >
            Área do Proprietário (Admin)
          </button>
        </div>
      </div>
    </footer>
  );
}
