import { describe, it, expect, beforeEach, vi } from "vitest";

const mockGet = vi.fn();

vi.mock("axios", async () => {
  return {
    default: {
      create: vi.fn(() => ({
        get: mockGet,
      })),
    },
    AxiosError: class AxiosError extends Error {
      constructor(message?: string) {
        super(message);
        this.name = "AxiosError";
      }
    },
  };
});

const { fetchProductsService, fetchProductDetailService, fetchProductCategoryService } =
  await import("../productService");

describe("Product Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockGet.mockReset();
  });

  it("should fetch product list successfully", async () => {
    const mockData = {
      items: [
        {
          id: "123",
          title: "Test Product",
          price: { currency: "USD", amount: 100, decimals: 0 },
          picture: "test.jpg",
          condition: "new",
          free_shipping: true,
          location: "Test City",
        },
      ],
      categories: [{ id: "cat1", name: "Category 1" }],
    };

    mockGet.mockResolvedValueOnce({ data: mockData });

    const response = await fetchProductsService("test");
    expect(response.items).toHaveLength(1);
    expect(response.categories[0].name).toBe("Category 1");
  });

  it("should fetch product details successfully", async () => {
    const mockProduct = {
      item: {
        id: "123",
        title: "Test Product",
        price: { currency: "USD", amount: 100, decimals: 0 },
        picture: "test.jpg",
        condition: "new",
        free_shipping: true,
        sold_quantity: 10,
        description: "A great product",
        categories: [],
        location: "Test City",
      },
    };

    mockGet.mockResolvedValueOnce({ data: mockProduct });

    const response = await fetchProductDetailService("123");
    expect(response.title).toBe("Test Product");
    expect(response.description).toBe("A great product");
  });

  it("should fetch product category successfully", async () => {
    const mockCategory = {
      path_from_root: [
        { id: "cat1", name: "Category 1" },
        { id: "cat2", name: "Category 2" },
      ],
    };

    mockGet.mockResolvedValueOnce({ data: mockCategory });

    const response = await fetchProductCategoryService("cat1");
    expect(response).toEqual(["Category 1", "Category 2"]);
  });

  it("should throw an error when fetchProductsService fails", async () => {
    mockGet.mockRejectedValueOnce(new Error("Network Error"));

    await expect(fetchProductsService("test")).rejects.toThrow(
      "Error al obtener productos"
    );
  });

  it("should throw an error when fetchProductDetailService fails", async () => {
    mockGet.mockRejectedValueOnce(new Error("Network Error"));

    await expect(fetchProductDetailService("123")).rejects.toThrow(
      "Error al obtener detalles del producto"
    );
  });

  it("should throw an error when fetchProductCategoryService fails", async () => {
    mockGet.mockRejectedValueOnce(new Error("Network Error"));

    await expect(fetchProductCategoryService("cat1")).rejects.toThrow(
      "Error al obtener categoría del producto"
    );
  });
});