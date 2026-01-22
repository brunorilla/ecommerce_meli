import axios, { AxiosInstance } from "axios";
import {
  SearchResult,
  ProductDetailResult,
  ProductCategory,
  Product,
  MeliSearchResponse,
  MeliProduct,
  MeliDescription,
  MeliCategory,
} from "../domain/Product";
import { config } from "../config";
import { DEFAULT_CATEGORY, ERROR_MESSAGES } from "../config/constants";

const createApiClient = (): AxiosInstance => {
  return axios.create({
    baseURL: config.api.mercadoLibre.baseUrl,
    timeout: config.api.mercadoLibre.timeout,
  });
};

const apiClient = createApiClient();

const extractDecimals = (price: number): number => {
  const decimalPart = (price % 1).toFixed(2).substring(2);
  return parseInt(decimalPart, 10) || 0;
};

const formatLocation = (city?: string, state?: string): string => {
  const cityName = city || ERROR_MESSAGES.UNKNOWN_CITY;
  const stateName = state || ERROR_MESSAGES.UNKNOWN_STATE;
  return `${cityName}, ${stateName}`;
};

const extractCategoriesFromFilters = (
  filters: MeliSearchResponse["filters"]
): ProductCategory[] => {
  const categoryFilter = filters.find((f) => f.id === "category");
  const pathFromRoot = categoryFilter?.values[0]?.path_from_root;

  if (!pathFromRoot?.length) {
    return [DEFAULT_CATEGORY];
  }

  return pathFromRoot.map((c) => ({
    id: c.id,
    name: c.name,
  }));
};

const mapMeliProductToProduct = (item: MeliProduct): Product => ({
  id: item.id,
  title: item.title,
  price: {
    currency: item.currency_id,
    amount: Math.floor(item.price),
    decimals: extractDecimals(item.price),
  },
  picture: item.thumbnail,
  condition: item.condition,
  free_shipping: item.shipping.free_shipping,
  location: formatLocation(item.address?.city_name, item.address?.state_name),
});

export class ProductService {
  static async searchProducts(
    query?: string,
    category?: string
  ): Promise<SearchResult> {
    const params = new URLSearchParams();
    if (query) params.append("q", query);
    if (category) params.append("category", category);

    const url = `/sites/${config.api.mercadoLibre.siteId}/search?${params.toString()}`;

    const response = await apiClient.get<MeliSearchResponse>(url);

    const categories = extractCategoriesFromFilters(response.data.filters);

    const items = response.data.results
      .slice(0, config.search.maxResults)
      .map(mapMeliProductToProduct);

    return {
      author: config.author,
      categories,
      items,
    };
  }

  static async getProductDetail(id: string): Promise<ProductDetailResult> {
    const [itemRes, descRes] = await Promise.all([
      apiClient.get<MeliProduct>(`/items/${id}`),
      apiClient.get<MeliDescription>(`/items/${id}/description`),
    ]);

    const item = itemRes.data;
    const description = descRes.data.plain_text;

    const categoryRes = await apiClient.get<MeliCategory>(
      `/categories/${item.category_id}`
    );
    const categories = categoryRes.data.path_from_root;

    return {
      author: config.author,
      item: {
        id: item.id,
        title: item.title,
        price: {
          currency: item.currency_id,
          amount: Math.floor(item.price),
          decimals: extractDecimals(item.price),
        },
        picture: item.thumbnail,
        condition: item.condition,
        free_shipping: item.shipping.free_shipping,
        sold_quantity: item.sold_quantity,
        location: formatLocation(
          item.seller_address?.city?.name,
          item.seller_address?.state?.name
        ),
        description,
        categories,
      },
    };
  }
}