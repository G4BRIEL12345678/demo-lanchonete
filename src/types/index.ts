export type CategoryName =
  | 'Hambúrgueres'
  | 'Combos'
  | 'Porções'
  | 'Bebidas'
  | 'Sobremesas'
  | string;

export interface Product {
  id: string;
  name: string;
  displayPrice: string;
  price: number; // Valor numérico usado para cálculo no carrinho
  description: string;
  category: CategoryName;
  imageUrl: string;
  imageLabel?: string;
  featured: boolean;
  active: boolean;
}

export interface CategoryItem {
  id: string;
  name: string;
  order: number;
}

export interface StoreSettings {
  storeName: string;
  logoText: string;
  whatsappNumber: string; // Formato: 55 + DDD + Número (somente dígitos)
  address: string;
  openingHours: string;
  instagramUrl: string;
  facebookUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}
