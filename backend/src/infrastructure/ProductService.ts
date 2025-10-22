import axios from "axios";
import {SearchResult, ProductDetailResult, ProductCategory} from "../domain/Product";
import { config } from "../config/environment";
import { logger } from "../utils/logger";
import { NotFoundError, InternalServerError } from "../middleware/errorHandler";

const API_URL = config.API_BASE_URL;

const AUTHOR = { name: config.AUTHOR_NAME, lastname: config.AUTHOR_LASTNAME };

export class ProductService {
    static async searchProducts(query?: string, category?: string): Promise<SearchResult> {
        try {
            let url = `${API_URL}/sites/MLA/search?`;
            if (query) url += `q=${query}`;
            if (category) url += `${query ? "&" : ""}category=${category}`;

            let categories: ProductCategory[] = [];

            logger.info(`Searching products with query: ${query}, category: ${category}`);
            const response = await axios.get(url);

        try {
            categories = response.data.filters.find((f: any) => f.id === "category")?.values[0]?.path_from_root.map((c: any) => ({
                id: c.id,
                name: c.name
            })) || [];
        } catch (error: any) {
            logger.warn(`Error fetching categories in searchProducts: ${error.message}`);
        }

        if (!categories.length) {
            categories = [{id: "unknown", name: "Categoría indeterminada"}];
        }

        const items = response.data.results.slice(0, 10).map((item: any) => ({
            id: item.id,
            title: item.title,
            price: {
                currency: item.currency_id,
                amount: Math.floor(item.price),
                decimals: parseInt((item.price % 1).toFixed(2).substring(2)) || 0,
            },
            picture: item.thumbnail,
            condition: item.condition,
            free_shipping: item.shipping.free_shipping,
            location: `${item.address?.city_name || "Ciudad desconocida"}, ${item.address?.state_name || "Provincia desconocida"}`
        }));

            return {author: AUTHOR, categories, items};
        } catch (error: any) {
            logger.error(`Error searching products: ${error.message}`);
            throw new InternalServerError("Failed to search products");
        }
    }

    static async getProductDetail(id: string): Promise<ProductDetailResult> {
        try {
            logger.info(`Fetching product detail for ID: ${id}`);
            const [itemRes, descRes] = await Promise.all([
                axios.get(`${API_URL}/items/${id}`),
                axios.get(`${API_URL}/items/${id}/description`)
            ]);


        const item = itemRes.data;
        const description = descRes.data.plain_text;

        const categoryRes = await axios.get(`${API_URL}/categories/${item.category_id}`);
        const categories = categoryRes.data.path_from_root;

            return {
                author: AUTHOR,
                item: {
                    id: item.id,
                    title: item.title,
                    price: {
                        currency: item.currency_id,
                        amount: Math.floor(item.price),
                        decimals: parseInt((item.price % 1).toFixed(2).substring(2)) || 0,
                    },
                    picture: item.thumbnail,
                    condition: item.condition,
                    free_shipping: item.shipping.free_shipping,
                    sold_quantity: item.sold_quantity,
                    location: `${item.seller_address?.city?.name || "Ciudad desconocida"}, ${item.seller_address?.state?.name || "Provincia desconocida"}`,
                    description,
                    categories
                }
            };
        } catch (error: any) {
            if (error.response?.status === 404) {
                logger.warn(`Product not found: ${id}`);
                throw new NotFoundError(`Product with ID ${id} not found`);
            }
            logger.error(`Error fetching product detail: ${error.message}`);
            throw new InternalServerError("Failed to fetch product details");
        }
    }
}