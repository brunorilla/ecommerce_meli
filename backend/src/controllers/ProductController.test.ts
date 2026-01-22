import { Request, Response, NextFunction } from "express";
import { ProductController } from "./ProductController";
import { ProductService } from "../infrastructure/ProductService";
import type { SearchResult, ProductDetailResult, ProductCondition } from "../domain/Product";

describe("ProductController", () => {
  let mockNext: NextFunction;

  beforeEach(() => {
    jest.clearAllMocks();
    mockNext = jest.fn();
  });

  describe("search", () => {
    it("debería llamar a next con error si no se provee ni 'q' ni 'category'", async () => {
      const req = { query: {} } as Partial<Request>;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as Partial<Response>;

      await ProductController.search(
        req as Request,
        res as Response,
        mockNext
      );

      expect(mockNext).toHaveBeenCalled();
    });

    it("debería llamar a ProductService.searchProducts y retornar el resultado cuando se provee 'q'", async () => {
      const req = { query: { q: "iphone" } } as Partial<Request>;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as Partial<Response>;

      const mockResult: SearchResult = {
        author: { name: "Bruno", lastname: "Rilla Santiago" },
        categories: [{ id: "cat1", name: "Phones" }],
        items: [
          {
            id: "1",
            title: "iPhone",
            price: { currency: "USD", amount: 1000, decimals: 0 },
            picture: "url",
            condition: "new" as ProductCondition,
            free_shipping: true,
            location: "burzaco, Buenos Aires",
          },
        ],
      };

      const searchProductsSpy = jest
        .spyOn(ProductService, "searchProducts")
        .mockResolvedValue(mockResult);

      await ProductController.search(
        req as Request,
        res as Response,
        mockNext
      );

      expect(searchProductsSpy).toHaveBeenCalledWith("iphone", undefined);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(mockResult);
    });

    it("debería llamar a ProductService.searchProducts y retornar el resultado cuando se provee 'category'", async () => {
      const req = { query: { category: "electronics" } } as Partial<Request>;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as Partial<Response>;

      const mockResult: SearchResult = {
        author: { name: "Bruno", lastname: "Rilla Santiago" },
        categories: [{ id: "cat2", name: "Electronics" }],
        items: [
          {
            id: "2",
            title: "TV",
            price: { currency: "USD", amount: 2000, decimals: 0 },
            picture: "url",
            condition: "new" as ProductCondition,
            free_shipping: false,
            location: "burzaco, Buenos Aires",
          },
        ],
      };

      const searchProductsSpy = jest
        .spyOn(ProductService, "searchProducts")
        .mockResolvedValue(mockResult);

      await ProductController.search(
        req as Request,
        res as Response,
        mockNext
      );

      expect(searchProductsSpy).toHaveBeenCalledWith(undefined, "electronics");
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(mockResult);
    });

    it("debería llamar a next con error cuando ocurre un error en searchProducts", async () => {
      const req = { query: { q: "error" } } as Partial<Request>;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as Partial<Response>;

      const testError = new Error("Test error");
      jest.spyOn(ProductService, "searchProducts").mockRejectedValue(testError);

      await ProductController.search(
        req as Request,
        res as Response,
        mockNext
      );

      expect(mockNext).toHaveBeenCalledWith(testError);
    });
  });

  describe("getDetail", () => {
    it("debería llamar a next con error si no se provee el ID del producto", async () => {
      const req = { params: {} } as Partial<Request>;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as Partial<Response>;

      await ProductController.getDetail(
        req as Request,
        res as Response,
        mockNext
      );

      expect(mockNext).toHaveBeenCalled();
    });

    it("debería llamar a ProductService.getProductDetail y retornar el resultado cuando se provee un ID", async () => {
      const req = { params: { id: "123" } } as Partial<Request>;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as Partial<Response>;

      const mockResult: ProductDetailResult = {
        author: { name: "Bruno", lastname: "Rilla Santiago" },
        item: {
          id: "123",
          title: "Producto Test",
          price: { currency: "USD", amount: 100, decimals: 0 },
          picture: "url",
          condition: "new" as ProductCondition,
          free_shipping: true,
          sold_quantity: 5,
          description: "Some description",
          categories: [{ id: "cat1", name: "Test Category" }],
          location: "burzaco, Buenos Aires",
        },
      };

      const getProductDetailSpy = jest
        .spyOn(ProductService, "getProductDetail")
        .mockResolvedValue(mockResult);

      await ProductController.getDetail(
        req as Request,
        res as Response,
        mockNext
      );

      expect(getProductDetailSpy).toHaveBeenCalledWith("123");
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(mockResult);
    });

    it("debería llamar a next con error cuando ocurre un error en getProductDetail", async () => {
      const req = { params: { id: "123" } } as Partial<Request>;
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn(),
      } as Partial<Response>;

      const testError = new Error("Test error");
      jest
        .spyOn(ProductService, "getProductDetail")
        .mockRejectedValue(testError);

      await ProductController.getDetail(
        req as Request,
        res as Response,
        mockNext
      );

      expect(mockNext).toHaveBeenCalledWith(testError);
    });
  });
});