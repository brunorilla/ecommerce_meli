export interface ProductCategory {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  title: string;
  price: string;
  imageUrl: string;
  condition: ProductCondition;
  freeShipping: boolean;
  location: string;
}

export interface ProductDetail extends Product {
  soldQuantity: number;
  description: string;
  categories: ProductCategory[];
}

export type ProductCondition = "new" | "used" | "refurbished";

export interface BackendPrice {
  currency: string;
  amount: number;
  decimals: number;
}

export interface BackendProduct {
  id: string;
  title: string;
  price: BackendPrice;
  picture: string;
  condition: ProductCondition;
  free_shipping: boolean;
  location: string;
}

export interface BackendProductDetail extends BackendProduct {
  sold_quantity: number;
  description: string;
  categories: ProductCategory[];
}

export interface SearchResponse {
  author: {
    name: string;
    lastname: string;
  };
  categories: ProductCategory[];
  items: BackendProduct[];
}

export interface ProductDetailResponse {
  author: {
    name: string;
    lastname: string;
  };
  item: BackendProductDetail;
}

export interface ApiError {
  success: false;
  error: {
    message: string;
    code: number;
  };
}
