import { Request, Response, NextFunction } from "express";
import { query, param, validationResult } from "express-validator";
import { BadRequestError } from "./errorHandler";

export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const errorMessages = errors.array().map((err) => err.msg).join(", ");
        throw new BadRequestError(errorMessages);
    }
    next();
};

export const searchProductsValidation = [
    query("q")
        .optional()
        .isString()
        .trim()
        .isLength({ min: 1, max: 200 })
        .withMessage("Query must be between 1 and 200 characters"),
    query("category")
        .optional()
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage("Category must be between 1 and 100 characters"),
    validateRequest,
];

export const getProductDetailValidation = [
    param("id")
        .isString()
        .trim()
        .notEmpty()
        .withMessage("Product ID is required")
        .isLength({ min: 1, max: 50 })
        .withMessage("Product ID must be between 1 and 50 characters"),
    validateRequest,
];
