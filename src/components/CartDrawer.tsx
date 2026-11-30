import { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FALLBACK_IMAGE } from '../data/demoData';
import type { CartItem, StoreSettings } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  settings: StoreSettings;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  subtotal,
  settings,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Pix');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleCheckoutWhatsApp = () => {
    if (items.length === 0) return;

    const lines = items.map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} (${item.product.category}) — ${formatBRL(
          item.product.price * item.quantity
        )}`
    );

    const message = [
      `Olá, *${settings.storeName}*! Gostaria de fazer um pedido:`,
      '',
      ...lines,
      '',
      `*Total estimado:* ${formatBRL(subtotal)}`,
      `*Cliente:* ${customerName.trim() || 'Não informado'}`,
      `*Endereço / Retirada:* ${address.trim() || 'A combinar'}`,
      `*Forma de pagamento:* ${paymentMethod}`,
      notes.trim() ? `*Observações:* ${notes.trim()}` : '',
      '',
      '_Pedido enviado pelo Cardápio Digital (Modelo de Demonstração)_',
    ]
      .filter(Boolean)
      .join('\n');

    const cleanPhone = settings.whatsappNumber.replace(/\D/g, '');
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col border-l border-zinc-800 bg-brand-black shadow-2xl">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-brand-yellow" />
            <h2 className="font-display text-xl font-bold uppercase text-white">
              Seu Pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
            aria-label="Fechar carrinho"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Lista de Itens */}
        <div className="flex-1 space-y-4 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="flex h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-800 text-center">
              <ShoppingBag className="h-10 w-10 text-zinc-600" />
              <p className="mt-3 text-sm font-semibold text-zinc-300">
                Seu carrinho está vazio
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Adicione itens do cardápio para montar seu pedido.
              </p>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3 rounded-xl border border-zinc-800 bg-brand-surface p-3"
                >
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-white">
                          {item.product.name}
                        </p>
                        <p className="text-xs text-zinc-400">
                          {item.product.category} • {item.product.displayPrice}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.product.id)}
                        className="text-zinc-500 transition hover:text-brand-red"
                        aria-label="Remover item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-brand-black px-2 py-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, -1)}
                          className="text-zinc-300 hover:text-brand-yellow"
                          aria-label="Diminuir quantidade"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[20px] text-center text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.product.id, 1)}
                          className="text-zinc-300 hover:text-brand-yellow"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-xs font-bold text-brand-yellow">
                        Subtotal: {formatBRL(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Dados para entrega */}
              <div className="space-y-3 rounded-xl border border-zinc-800 bg-brand-surface p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-yellow">
                  Dados para Finalizar no WhatsApp
                </p>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Seu nome"
                  className="w-full rounded-lg border border-zinc-700 bg-brand-black px-3 py-2 text-sm text-white placeholder-zinc-500 outline-none focus:border-brand-yellow"
                />

                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Endereço de entrega ou Retirada"
                  className="w-full rounded-lg border border-zinc-700 bg-brand-black px-3 py-2 text-sm text-white placeholder-zinc-500 outline-none focus:border-brand-yellow"
                />

                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-lg border border-zinc-700 bg-brand-black px-3 py-2 text-sm text-white outline-none focus:border-brand-yellow"
                >
                  <option value="Pix">Pagamento: Pix</option>
                  <option value="Cartão na entrega">Pagamento: Cartão na entrega</option>
                  <option value="Dinheiro">Pagamento: Dinheiro</option>
                </select>

                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Observações (ex: sem cebola, ponto da carne...)"
                  className="w-full rounded-lg border border-zinc-700 bg-brand-black px-3 py-2 text-sm text-white placeholder-zinc-500 outline-none focus:border-brand-yellow"
                />
              </div>
            </>
          )}
        </div>

        {/* Rodapé do Carrinho */}
        {items.length > 0 && (
          <div className="border-t border-zinc-800 bg-brand-surface p-5">
            <div className="mb-1 flex items-center justify-between text-sm text-zinc-400">
              <span>Subtotal (simulação)</span>
              <span>{formatBRL(subtotal)}</span>
            </div>
            <div className="mb-4 flex items-center justify-between text-lg font-extrabold text-white">
              <span>Total</span>
              <span className="text-brand-yellow">{formatBRL(subtotal)}</span>
            </div>

            <button
              type="button"
              onClick={handleCheckoutWhatsApp}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3.5 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-green-600/20 transition hover:bg-green-500"
            >
              <MessageCircle className="h-5 w-5" />
              Finalizar Pedido pelo WhatsApp
            </button>

            <button
              type="button"
              onClick={onClear}
              className="mt-2.5 w-full text-center text-xs font-semibold text-zinc-500 transition hover:text-zinc-300"
            >
              Limpar carrinho
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
