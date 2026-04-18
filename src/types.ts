export interface StorePrice {
  storeName: string;
  price: number;
  url: string;
}

export interface Product {
  id: string;
  name: string;
  image: string;
  basePrice: number; // For simulation or reference
  storePrices: StorePrice[];
  rating: number;
  description: string;
  pros: string[];
  cons: string[];
  badge?: 'Melhor Custo-Benefício' | 'Escolha Premium' | 'Mais Vendido';
  specs: Record<string, string>;
  updatedAt?: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  heroImage: string;
  intro: string;
  products: Product[];
  verdict: string;
  faq: FAQ[];
  publishedDate: string;
}

export interface FlashDeal {
  id: string;
  name: string;
  image: string;
  originalPrice: number;
  dealPrice: number;
  url: string;
  endTime: string;
  storeName: string;
}

export type Category = 'Cozinha' | 'Limpeza' | 'Tecnologia' | 'Quarto' | 'Áudio' | 'Escritório' | 'Videogames' | 'Telemóveis' | 'Viagem' | 'Smartwatches' | 'Informática';
