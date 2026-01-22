import { Request, Response, NextFunction } from "express";
import { ProductService } from "../infrastructure/ProductService";
import { BadRequestError } from "../middleware/errorHandler";
import { HTTP_STATUS, ERROR_MESSAGES } from "../config/constants";

export class ProductController {
  static async search(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const query = req.query.q as string | undefined;
      const category = req.query.category as string | undefined;

      if (!query && !category) {
        throw new BadRequestError(ERROR_MESSAGES.MISSING_SEARCH_PARAMS);
      }

      const result = await ProductService.searchProducts(query, category);
      res.status(HTTP_STATUS.OK).json(result);
    } catch (error) {
      next(error);
    }
  }

  static async getDetail(
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        throw new BadRequestError(ERROR_MESSAGES.MISSING_PRODUCT_ID);
      }

      const result = await ProductService.getProductDetail(id);
      res.status(HTTP_STATUS.OK).json(result);
    } catch (error) {
      next(error);
    }
  }
}