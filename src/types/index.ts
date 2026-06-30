export interface Product {
  id: string;
  name: string;
  cat: string;
  icon: string;
  price: number;
  was: number | null;
  rating: number;
  reviews: number;
  stock: number;
  badges: string[];
  desc?: string;
}

export interface CartItem {
  id: string;
  qty: number;
}

export interface BadgeMeta {
  cls: string;
  label: string;
}

export interface Review {
  name: string;
  loc: string;
  rating: number;
  product: string;
  text: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface PurchaseItem {
  name: string;
  city: string;
  product: string;
}
