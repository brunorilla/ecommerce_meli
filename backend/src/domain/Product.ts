export interface Author {
  name: string;
  lastname: string;
}

export interface Price {
  currency: string;
  amount: number;
  decimals: number;
}

export interface ProductCategory {
  id: string;
  name: string;
}

export type ProductCondition = "new" | "used" | "refurbished";

export interface Product {
  id: string;
  title: string;
  price: Price;
  picture: string;
  condition: ProductCondition;
  free_shipping: boolean;
  location: string;
}

export interface ProductDetail extends Product {
  sold_quantity: number;
  description: string;
  categories: ProductCategory[];
}

export interface SearchResult {
  author: Author;
  categories: ProductCategory[];
  items: Product[];
}

export interface ProductDetailResult {
  author: Author;
  item: ProductDetail;
}

export interface MeliSearchResponse {
  results: MeliProduct[];
  filters: MeliFilter[];
}

export interface MeliProduct {
  id: string;
  title: string;
  price: number;
  currency_id: string;
  thumbnail: string;
  condition: ProductCondition;
  shipping: {
    free_shipping: boolean;
  };
  address?: {
    city_name?: string;
    state_name?: string;
  };
  seller_address?: {
    city?: { name?: string };
    state?: { name?: string };
  };
  category_id: string;
  sold_quantity: number;
}

export interface MeliFilter {
  id: string;
  values: Array<{
    path_from_root?: Array<{ id: string; name: string }>;
  }>;
}

export interface MeliDescription {
  plain_text: string;
}

export interface MeliCategory {
  path_from_root: ProductCategory[];
}