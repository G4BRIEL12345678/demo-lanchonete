import type { CategoryItem, Product, ReviewItem, StoreSettings } from '../types';

export const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80';

export const HERO_BANNER_IMAGE =
  'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=85';

export const INITIAL_STORE_SETTINGS: StoreSettings = {
  storeName: 'NOME DA SUA LANCHONETE AQUI',
  logoText: 'SUA LOGO AQUI',
  // INSIRA AQUI O WHATSAPP REAL DO ESTABELECIMENTO (55 + DDD + NÚMERO)
  whatsappNumber: '5532999999999',
  address: 'Rua Exemplo da Gastronomia, 123 — Centro (Endereço Fictício de Demonstração)',
  openingHours: 'Terça a Domingo: 18h00 às 23h30 (Horário de Demonstração)',
  instagramUrl: 'https://instagram.com',
  facebookUrl: 'https://facebook.com',
};

export const INITIAL_CATEGORIES: CategoryItem[] = [
  { id: 'cat-1', name: 'Hambúrgueres', order: 1 },
  { id: 'cat-2', name: 'Combos', order: 2 },
  { id: 'cat-3', name: 'Porções', order: 3 },
  { id: 'cat-4', name: 'Bebidas', order: 4 },
  { id: 'cat-5', name: 'Sobremesas', order: 5 },
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'SEU NOME AQUI',
    displayPrice: 'SEU PREÇO AQUI',
    price: 34.9,
    description: 'Descrição do produto aqui',
    category: 'Hambúrgueres',
    imageUrl:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80',
    imageLabel: 'Foto ilustrativa: Hambúrguer Artesanal',
    featured: true,
    active: true,
  },
  {
    id: 'prod-2',
    name: 'SEU NOME AQUI',
    displayPrice: 'SEU PREÇO AQUI',
    price: 38.9,
    description: 'Descrição do produto aqui',
    category: 'Hambúrgueres',
    imageUrl:
      'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=80',
    imageLabel: 'Foto ilustrativa: X-Bacon',
    featured: true,
    active: true,
  },
  {
    id: 'prod-3',
    name: 'SEU NOME AQUI',
    displayPrice: 'SEU PREÇO AQUI',
    price: 29.9,
    description: 'Descrição do produto aqui',
    category: 'Hambúrgueres',
    imageUrl:
      'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=900&q=80',
    imageLabel: 'Foto ilustrativa: X-Salada',
    featured: false,
    active: true,
  },
  {
    id: 'prod-4',
    name: 'SEU NOME AQUI',
    displayPrice: 'SEU PREÇO AQUI',
    price: 24.9,
    description: 'Descrição do produto aqui',
    category: 'Hambúrgueres',
    imageUrl:
      'https://images.unsplash.com/photo-1612392062631-94dd858cba88?auto=format&fit=crop&w=900&q=80',
    imageLabel: 'Foto ilustrativa: Cachorro-Quente Especial',
    featured: false,
    active: true,
  },
  {
    id: 'prod-5',
    name: 'SEU NOME AQUI',
    displayPrice: 'SEU PREÇO AQUI',
    price: 49.9,
    description: 'Descrição do produto aqui',
    category: 'Combos',
    imageUrl:
      'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=80',
    imageLabel: 'Foto ilustrativa: Combo Hambúrguer + Batata + Bebida',
    featured: true,
    active: true,
  },
  {
    id: 'prod-6',
    name: 'SEU NOME AQUI',
    displayPrice: 'SEU PREÇO AQUI',
    price: 79.9,
    description: 'Descrição do produto aqui',
    category: 'Combos',
    imageUrl:
      'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=900&q=80',
    imageLabel: 'Foto ilustrativa: Combo Duplo',
    featured: false,
    active: true,
  },
  {
    id: 'prod-7',
    name: 'SEU NOME AQUI',
    displayPrice: 'SEU PREÇO AQUI',
    price: 22.9,
    description: 'Descrição do produto aqui',
    category: 'Porções',
    imageUrl:
      'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80',
    imageLabel: 'Foto ilustrativa: Batata Frita Crocante',
    featured: true,
    active: true,
  },
  {
    id: 'prod-8',
    name: 'SEU NOME AQUI',
    displayPrice: 'SEU PREÇO AQUI',
    price: 8.5,
    description: 'Descrição do produto aqui',
    category: 'Bebidas',
    imageUrl:
      'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=900&q=80',
    imageLabel: 'Foto ilustrativa: Refrigerante Gelado',
    featured: false,
    active: true,
  },
  {
    id: 'prod-9',
    name: 'SEU NOME AQUI',
    displayPrice: 'SEU PREÇO AQUI',
    price: 21.9,
    description: 'Descrição do produto aqui',
    category: 'Sobremesas',
    imageUrl:
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80',
    imageLabel: 'Foto ilustrativa: Milk-Shake Cremoso',
    featured: false,
    active: true,
  },
];

export const DEMO_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Carlos M. (Cliente Demonstração)',
    rating: 5,
    comment:
      'Pedido super rápido pelo WhatsApp e o lanche chegou quentinho. Experiência excelente no celular!',
    date: 'Avaliação Fictícia • Demonstração',
  },
  {
    id: 'rev-2',
    author: 'Juliana S. (Cliente Demonstração)',
    rating: 5,
    comment:
      'Cardápio muito fácil de navegar e fotos que dão água na boca. Pedi o combo e a batata veio crocante.',
    date: 'Avaliação Fictícia • Demonstração',
  },
  {
    id: 'rev-3',
    author: 'Rafael T. (Cliente Demonstração)',
    rating: 5,
    comment:
      'Atendimento nota 10 e entrega no prazo. Muito mais prático montar o pedido direto no site.',
    date: 'Avaliação Fictícia • Demonstração',
  },
];
