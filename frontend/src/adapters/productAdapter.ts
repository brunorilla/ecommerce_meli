import type {
  BackendProduct,
  BackendProductDetail,
  Product,
  ProductDetail,
} from "../types";

export type { Product, ProductDetail, ProductCategory } from "../types";

const formatPrice = (currency: string, amount: number): string => {
  return `${currency} ${amount.toLocaleString("es-AR")}`;
};

const adaptSingleProduct = (product: BackendProduct): Product => ({
  id: product.id,
  title: product.title,
  price: formatPrice(product.price.currency, product.price.amount),
  imageUrl: product.picture,
  condition: product.condition,
  freeShipping: product.free_shipping,
  location: product.location,
});

export const adaptProductList = (backendProducts: BackendProduct[]): Product[] => {
  return backendProducts.map(adaptSingleProduct);
};

export const adaptProductDetail = (
  backendProduct: BackendProductDetail
): ProductDetail => ({
  ...adaptSingleProduct(backendProduct),
  soldQuantity: backendProduct.sold_quantity,
  description: backendProduct.description,
  categories: backendProduct.categories,
});