import type { ProductCondition } from "../../domain/Product";

const mockGet = jest.fn();

jest.mock("axios", () => ({
  create: jest.fn(() => ({
    get: mockGet,
  })),
}));

import { ProductService } from "../ProductService";

describe("ProductService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGet.mockReset();
  });

  describe("searchProducts", () => {
    it("debe retornar el SearchResult con las categorías mapeadas y los items procesados", async () => {
      const fakeResponse = {
        data: {
          filters: [
            {
              id: "category",
              values: [
                {
                  path_from_root: [
                    { id: "cat1", name: "Phones" },
                    { id: "cat2", name: "Smartphones" },
                  ],
                },
              ],
            },
          ],
          results: [
            {
              id: "1",
              title: "iPhone 12",
              price: 1000.45,
              currency_id: "USD",
              thumbnail: "http://example.com/iphone12.jpg",
              condition: "new" as ProductCondition,
              shipping: { free_shipping: true },
              address: { city_name: "burzaco", state_name: "Buenos Aires" },
            },
            {
              id: "2",
              title: "iPhone 13",
              price: 1200.99,
              currency_id: "USD",
              thumbnail: "http://example.com/iphone13.jpg",
              condition: "new" as ProductCondition,
              shipping: { free_shipping: false },
              address: { city_name: "burzaco", state_name: "Buenos Aires" },
            },
          ],
        },
      };

      mockGet.mockResolvedValueOnce(fakeResponse);

      const result = await ProductService.searchProducts("iphone");

      expect(mockGet).toHaveBeenCalledWith("/sites/MLA/search?q=iphone");

      expect(result.author).toEqual({ name: "Bruno", lastname: "Rilla Santiago" });
      expect(result.categories).toEqual([
        { id: "cat1", name: "Phones" },
        { id: "cat2", name: "Smartphones" },
      ]);
      expect(result.items).toHaveLength(2);
      expect(result.items[0].id).toBe("1");
      expect(result.items[0].title).toBe("iPhone 12");
      expect(result.items[0].free_shipping).toBe(true);
    });

    it("debe retornar la categoría por defecto cuando no se encuentran filtros", async () => {
      const fakeResponse = {
        data: {
          filters: [],
          results: [
            {
              id: "1",
              title: "iPhone 12",
              price: 1000.45,
              currency_id: "USD",
              thumbnail: "http://example.com/iphone12.jpg",
              condition: "new" as ProductCondition,
              shipping: { free_shipping: true },
              address: { city_name: "burzaco", state_name: "Buenos Aires" },
            },
          ],
        },
      };

      mockGet.mockResolvedValueOnce(fakeResponse);

      const result = await ProductService.searchProducts("iphone");

      expect(result.categories).toEqual([
        { id: "unknown", name: "Categoría indeterminada" },
      ]);
    });
  });

  describe("getProductDetail", () => {
    it("debe retornar el ProductDetailResult con item y categorías", async () => {
      const id = "123";

      const itemData = {
        id: "123",
        title: "Producto 123",
        price: 200.99,
        currency_id: "USD",
        thumbnail: "http://example.com/product123.jpg",
        condition: "used" as ProductCondition,
        shipping: { free_shipping: false },
        sold_quantity: 10,
        category_id: "cat123",
      };

      const descriptionData = {
        plain_text: "Este es un producto de prueba",
      };

      const categoryData = {
        path_from_root: [
          { id: "cat1", name: "Electronics" },
          { id: "cat2", name: "Gadgets" },
        ],
      };

      mockGet
        .mockResolvedValueOnce({ data: itemData })
        .mockResolvedValueOnce({ data: descriptionData })
        .mockResolvedValueOnce({ data: categoryData });

      const result = await ProductService.getProductDetail(id);

      expect(result.author).toEqual({ name: "Bruno", lastname: "Rilla Santiago" });
      expect(result.item.id).toBe("123");
      expect(result.item.title).toBe("Producto 123");
      expect(result.item.condition).toBe("used");
      expect(result.item.description).toBe("Este es un producto de prueba");
      expect(result.item.categories).toEqual(categoryData.path_from_root);

      expect(mockGet).toHaveBeenCalledWith(`/items/${id}`);
      expect(mockGet).toHaveBeenCalledWith(`/items/${id}/description`);
      expect(mockGet).toHaveBeenCalledWith(`/categories/${itemData.category_id}`);
    });
  });
});