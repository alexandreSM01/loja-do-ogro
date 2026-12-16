export type ProductCategory =
  | 'Redes & Infraestrutura'
  | 'Hardware & Upgrades'
  | 'Periféricos & Acessórios';

export type CategoryFilter = 'Todos' | ProductCategory;

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  shortSpec: string;
  specs: string;
  price: number;
  icon: string;
  image: string;
  badge?: string;
}

export interface CartItem extends Product {
  qty: number;
}

export interface CatalogPayload {
  store: string;
  cnpj: string;
  whatsapp: string;
  products: Product[];
}

export interface ServiceItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  highlights: string[];
  accent: 'amber' | 'emerald' | 'sky' | 'purple';
  featured?: boolean;
}
