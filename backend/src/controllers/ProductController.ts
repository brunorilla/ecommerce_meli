import { Request, Response } from "express";
import { ProductService } from "../infrastructure/ProductService";
import { asyncHandler, BadRequestError } from "../middleware/errorHandler";

export class ProductController {
    static search = asyncHandler(async (req: Request, res: Response) => {
        const query = req.query.q as string | undefined;
        const category = req.query.category as string | undefined;

        if (!query && !category) {
            throw new BadRequestError("Either 'q' or 'category' parameter is required");
        }

        const result = await ProductService.searchProducts(query, category);
        return res.json(result);
    });

    static getDetail = asyncHandler(async (req: Request, res: Response) => {
        const { id } = req.params;

        if (!id) {
            throw new BadRequestError("Product ID is required");
        }

        const result = await ProductService.getProductDetail(id);
        return res.json(result);
    });
}