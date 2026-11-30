import { Award, Clock, Flame, ShieldCheck, Star, Truck } from 'lucide-react';
import { DEMO_REVIEWS } from '../data/demoData';

export function FeaturesAndReviews() {
  const features = [
    {
      icon: Flame,
      title: 'Preparo Artesanal na Brasa',
      description:
        'Destaque os diferenciais reais da sua cozinha com textos persuasivos e foco em qualidade.',
    },
    {
      icon: Truck,
      title: 'Entrega Rápida e Quentinha',
      description:
        'Informe sua área de entrega, tempo médio e taxas direto na experiência do pedido.',
    },
    {
      icon: Clock,
      title: 'Pedido Direto no WhatsApp',
      description:
        'O cliente monta o carrinho e envia o pedido pronto no seu WhatsApp em segundos, sem taxas de aplicativo.',
    },
    {
      icon: ShieldCheck,
      title: '100% Personalizável',
      description:
        'Painel administrativo pronto para atualizar preços, fotos, categorias e disponibilidade quando quiser.',
    },
  ];

  return (
    <>
      {/* Diferenciais */}
      <section
        id="diferenciais"
        className="border-y border-zinc-800/80 bg-brand-surface/60 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-yellow">
              <Award className="h-4 w-4" />
              Por que escolher a gente
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
              Nossos <span className="text-brand-red">Diferenciais</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="rounded-2xl border border-zinc-800 bg-brand-black p-6 transition hover:border-brand-red/60"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/15 text-brand-yellow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold uppercase text-white">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Avaliações Fictícias de Demonstração */}
      <section id="avaliacoes" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-yellow">
              Prova Social (Demonstração)
            </span>
            <h2 className="mt-1 font-display text-3xl font-bold uppercase text-white sm:text-4xl">
              Avaliações de <span className="text-brand-yellow">Clientes</span>
            </h2>
          </div>
          <span className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-1.5 text-xs font-semibold text-zinc-400">
            Depoimentos fictícios para demonstração comercial
          </span>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {DEMO_REVIEWS.map((review) => (
            <div
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-brand-surface p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-brand-yellow">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-zinc-800 pt-4">
                <p className="text-sm font-bold text-white">{review.author}</p>
                <p className="text-xs text-zinc-500">{review.date}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
