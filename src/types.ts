export type Currency = 'BDT' | 'USD';

export interface ProductInfo {
  id: string;
  title: string;
  brand: string;
  category: string;
  inStock: boolean;
  regularPrice: number;
  salePrice: number;
  images: string[];
  features: string[];
  specifications: Record<string, string>;
  description: string;
  faqs: { question: string; answer: string }[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}
