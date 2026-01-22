import axios, { AxiosError, AxiosInstance } from "axios";
import { adaptProductList, adaptProductDetail } from "../adapters/productAdapter";
import { config } from "../config";
import { API_ENDPOINTS } from "../config/constants";
import type {
  SearchResponse,
  ProductDetailResponse,
  Product,
  ProductDetail,
  ProductCategory,
} from "../types";

const createApiClient = (): AxiosInstance => {
  return axios.create({
    baseURL: config.apiUrl,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

const apiClient = createApiClient();

const handleApiError = (error: unknown, defaultMessage: string): never => {
  if (error instanceof AxiosError) {
    const message = error.response?.data?.error?.message || defaultMessage;
    throw new Error(message);
  }
  throw new Error(defaultMessage);
};

interface ProductsResult {
  items: Product[];
  categories: ProductCategory[];
}

export const fetchProductsService = async (
  query?: string,
  category?: string
): Promise<ProductsResult> => {
  try {
    const params = new URLSearchParams();
    if (query) params.append("q", query);
    else if (category) params.append("category", category);

    const url = `${API_ENDPOINTS.ITEMS}?${params.toString()}`;
    const response = await apiClient.get<SearchResponse>(url);

    return {
      items: adaptProductList(response.data.items),
      categories: response.data.categories,
    };
  } catch (error) {
    return handleApiError(error, "Error al obtener productos");
  }
};

export const fetchProductDetailService = async (
  id: string
): Promise<ProductDetail> => {
  try {
    const response = await apiClient.get<ProductDetailResponse>(
      API_ENDPOINTS.ITEM_DETAIL(id)
    );
    return adaptProductDetail(response.data.item);
  } catch (error) {
    return handleApiError(error, "Error al obtener detalles del producto");
  }
};

export const fetchProductCategoryService = async (
  categoryId: string
): Promise<string[]> => {
  try {
    const response = await apiClient.get(`/api/categories/${categoryId}`);
    return response.data.path_from_root.map(
      (cat: { name: string }) => cat.name
    );
  } catch (error) {
    return handleApiError(error, "Error al obtener categoría del producto");
  }
};